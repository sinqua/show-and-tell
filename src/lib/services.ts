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
export async function listServices(): Promise<BoardService[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("service_board")
    .select("id, title, url, description, created_at, praise_count, suggestion_count")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) throw new Error(`서비스 목록을 불러오지 못했습니다: ${error.message}`);
  return data;
}
