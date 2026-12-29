import { createClient } from "@supabase/supabase-js";

/** 로그인 정보가 필요 없는 공개 읽기용 클라이언트. 환경 변수가 없으면 null. */
export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
