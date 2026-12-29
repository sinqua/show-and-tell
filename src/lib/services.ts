import { cache } from "react";
import { type FeedbackKind, isUuid } from "./feedback";
import { createPublicClient } from "./supabase";

export type BoardService = {
  id: string;
  title: string;
  url: string;
  description: string;
  created_at: string;
  praise_count: number;
  suggestion_count: number;
};

/** 최근 등록된 서비스와 피드백 수. 데이터베이스 연결 전에는 빈 목록이다. */
export const listServices = cache(async (): Promise<BoardService[]> => {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("service_board")
    .select("id, title, url, description, created_at, praise_count, suggestion_count")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw new Error(`서비스 목록을 불러오지 못했습니다: ${error.message}`);
  return data;
});

export type Service = Omit<BoardService, "praise_count" | "suggestion_count"> & {
  owner_id: string;
};

/** 서비스 하나. 없거나 잘못된 주소면 null. */
export const getService = cache(async (id: string): Promise<Service | null> => {
  const supabase = createPublicClient();
  if (!supabase || !isUuid(id)) return null;

  const { data, error } = await supabase
    .from("services")
    .select("id, title, url, description, created_at, owner_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`서비스를 불러오지 못했습니다: ${error.message}`);
  return data;
});

export type Feedback = {
  id: string;
  kind: FeedbackKind;
  body: string;
  author_id: string | null;
  created_at: string;
};

/** 한 서비스에 달린 한 종류의 피드백. 최근 100개까지. */
export async function listFeedback(serviceId: string, kind: FeedbackKind): Promise<Feedback[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("feedback")
    .select("id, kind, body, author_id, created_at")
    .eq("service_id", serviceId)
    .eq("kind", kind)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) throw new Error(`피드백을 불러오지 못했습니다: ${error.message}`);
  return data;
}
