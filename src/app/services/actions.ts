"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { isUuid } from "@/lib/feedback";
import {
  parseServiceInput,
  type ServiceErrors,
  type ServiceInput,
} from "@/lib/service-input";
import { createSessionClient, getViewer } from "@/lib/supabase-server";

export type ServiceFormState = {
  status: "idle" | "error" | "saved";
  message?: string;
  errors?: ServiceErrors;
  values?: ServiceInput;
};

const SIGNED_OUT = "로그인이 풀렸어요. 새로고침한 뒤 다시 로그인해 주세요.";

export async function postService(
  _previous: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  const { values, errors, input } = parseServiceInput(formData);
  if (!input) return { status: "error", errors, values };

  const [viewer, supabase] = await Promise.all([getViewer(), createSessionClient()]);
  if (!viewer || !supabase) {
    return { status: "error", message: SIGNED_OUT, values };
  }

  // owner_id는 데이터베이스가 로그인한 사용자로 채운다.
  const { error } = await supabase.from("services").insert(input);
  if (error) {
    console.error("서비스를 저장하지 못했습니다", error);
    return {
      status: "error",
      message: "저장하지 못했어요. 잠시 후 다시 시도해 주세요.",
      values,
    };
  }

  refresh();
  return { status: "saved" };
}

export async function updateService(
  serviceId: string,
  _previous: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  const { values, errors, input } = parseServiceInput(formData);
  if (!input) return { status: "error", errors, values };

  const [viewer, supabase] = await Promise.all([getViewer(), createSessionClient()]);
  if (!viewer || !supabase) return { status: "error", message: SIGNED_OUT, values };

  // 남의 서비스는 데이터베이스 정책에 걸려 바뀐 줄이 없는 채로 돌아온다.
  const { data, error } = isUuid(serviceId)
    ? await supabase.from("services").update(input).eq("id", serviceId).select("id")
    : { data: [], error: null };
  if (error || data.length === 0) {
    console.error("서비스를 수정하지 못했습니다", error ?? "바뀐 줄 없음");
    return {
      status: "error",
      message: "저장하지 못했어요. 이미 지워졌거나 내가 올린 서비스가 아닐 수 있어요.",
      values,
    };
  }

  refresh();
  redirect(`/services/${serviceId}`);
}

/** 지우면 게시판으로 이동하고, 실패하면 보여줄 문구를 돌려준다. */
export async function deleteService(serviceId: string): Promise<string> {
  const [viewer, supabase] = await Promise.all([getViewer(), createSessionClient()]);
  if (!viewer || !supabase) return SIGNED_OUT;

  // 달린 의견은 데이터베이스가 함께 지운다.
  const { data, error } = isUuid(serviceId)
    ? await supabase.from("services").delete().eq("id", serviceId).select("id")
    : { data: [], error: null };
  if (error || data.length === 0) {
    console.error("서비스를 지우지 못했습니다", error ?? "지운 줄 없음");
    return "지우지 못했어요. 새로고침한 뒤 다시 시도해 주세요.";
  }

  refresh();
  redirect("/#board");
}
