"use server";

import { refresh } from "next/cache";
import { FEEDBACK_LIMIT, type FeedbackKind, isFeedbackKind, isUuid } from "@/lib/feedback";
import { createAdminClient, getSenderHash } from "@/lib/supabase-admin";
import { createSessionClient, getViewer } from "@/lib/supabase-server";

export type FeedbackState = {
  status: "idle" | "error" | "saved";
  message?: string;
  bodyError?: string;
  values?: { kind: FeedbackKind; body: string };
};

const SAVE_FAILED = "저장하지 못했어요. 잠시 후 다시 시도해 주세요.";

export async function postFeedback(
  serviceId: string,
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const rawBody = formData.get("body");
  const body = typeof rawBody === "string" ? rawBody.replace(/\r\n/g, "\n").trim() : "";
  const kind = formData.get("kind");
  if (!isUuid(serviceId) || !isFeedbackKind(kind)) {
    return { status: "error", message: SAVE_FAILED };
  }

  const values = { kind, body };
  if (!body) return { status: "error", bodyError: "내용을 적어주세요.", values };
  if (body.length > FEEDBACK_LIMIT) {
    return {
      status: "error",
      bodyError: `${FEEDBACK_LIMIT}자까지 적을 수 있어요.`,
      values,
    };
  }
  // 사람 눈에 보이지 않는 칸이 채워졌으면 자동 등록 프로그램이다.
  if (formData.get("website")) return { status: "error", message: SAVE_FAILED, values };

  const viewer = await getViewer();
  const result = viewer
    ? await saveAsViewer(viewer.id, serviceId, kind, body)
    : await saveAnonymously(serviceId, kind, body);
  if (result) return { status: "error", message: result, values };

  refresh();
  return { status: "saved" };
}

/** 저장에 실패하면 보여줄 문구를, 성공하면 null을 돌려준다. */
async function saveAsViewer(
  viewerId: string,
  serviceId: string,
  kind: FeedbackKind,
  body: string,
) {
  const supabase = await createSessionClient();
  if (!supabase) return SAVE_FAILED;
  const { error } = await supabase
    .from("feedback")
    .insert({ service_id: serviceId, author_id: viewerId, kind, body });
  if (error) console.error("피드백을 저장하지 못했습니다", error);
  return error ? SAVE_FAILED : null;
}

async function saveAnonymously(serviceId: string, kind: FeedbackKind, body: string) {
  const supabase = createAdminClient();
  if (!supabase) return "지금은 로그인한 뒤에 남길 수 있어요.";
  const { data, error } = await supabase.rpc("post_anonymous_feedback", {
    p_service_id: serviceId,
    p_kind: kind,
    p_body: body,
    p_sender_hash: await getSenderHash(),
  });
  if (error) {
    console.error("익명 피드백을 저장하지 못했습니다", error);
    return SAVE_FAILED;
  }
  return data === true ? null : "짧은 시간에 많이 남기셨어요. 10분 뒤에 다시 시도해 주세요.";
}

export async function deleteFeedback(feedbackId: string) {
  const supabase = await createSessionClient();
  if (!supabase || !isUuid(feedbackId)) return;
  // 본인 글만 지워지도록 데이터베이스 정책이 막는다.
  const { error } = await supabase.from("feedback").delete().eq("id", feedbackId);
  if (error) console.error("피드백을 지우지 못했습니다", error);
  refresh();
}
