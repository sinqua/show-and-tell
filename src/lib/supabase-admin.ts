import "server-only";
import { createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";

/** 익명 피드백을 저장할 비밀 키가 서버에 설정되어 있는지. */
export function canPostAnonymously() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

/**
 * 모든 권한 정책을 건너뛰는 클라이언트. 익명 피드백 저장에만 쓴다.
 * 비밀 키가 없으면 null.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** 횟수 제한에 쓰는 보낸 사람 표시. 접속 주소를 되돌릴 수 없는 값으로 바꾼다. */
export async function getSenderHash() {
  // Vercel이 채우는 값이라 방문자가 바꿀 수 없다.
  const ip = (await headers()).get("x-real-ip") ?? "unknown";
  return createHmac("sha256", process.env.SUPABASE_SECRET_KEY ?? "")
    .update(ip)
    .digest("hex");
}
