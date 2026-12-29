"use server";

import { refresh } from "next/cache";
import {
  parseServiceInput,
  type ServiceErrors,
  type ServiceInput,
} from "@/lib/service-input";
import { createSessionClient, getViewer } from "@/lib/supabase-server";

export type PostState = {
  status: "idle" | "error" | "saved";
  message?: string;
  errors?: ServiceErrors;
  values?: ServiceInput;
};

export async function postService(
  _previous: PostState,
  formData: FormData,
): Promise<PostState> {
  const { values, errors, input } = parseServiceInput(formData);
  if (!input) return { status: "error", errors, values };

  const [viewer, supabase] = await Promise.all([getViewer(), createSessionClient()]);
  if (!viewer || !supabase) {
    return {
      status: "error",
      message: "로그인이 풀렸어요. 새로고침한 뒤 다시 로그인해 주세요.",
      values,
    };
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
