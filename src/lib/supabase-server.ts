import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";

/** 로그인한 사용자의 쿠키를 쓰는 서버용 클라이언트. 환경 변수가 없으면 null. */
export async function createSessionClient() {
  const cookieStore = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // 서버 컴포넌트에서는 쿠키를 쓸 수 없다. 세션 갱신은 proxy.ts가 맡는다.
        }
      },
    },
  });
}

export type Viewer = { id: string; name: string };

/** 검증된 로그인 사용자. 로그인하지 않았으면 null. */
export const getViewer = cache(async (): Promise<Viewer | null> => {
  // 토큰 만료 확인에 현재 시각을 쓰므로, 미리 렌더링하지 않고 요청 시점에 실행한다.
  await connection();
  const supabase = await createSessionClient();
  if (!supabase) return null;

  const { data } = await supabase.auth.getClaims();
  if (!data) return null;

  const name = data.claims.user_metadata?.user_name;
  return {
    id: data.claims.sub,
    name: typeof name === "string" ? name : "사용자",
  };
});
