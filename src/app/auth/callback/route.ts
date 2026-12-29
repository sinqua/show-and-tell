import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { LOGIN_NEXT_COOKIE, safeNextPath } from "@/lib/login-next";
import { createSessionClient } from "@/lib/supabase-server";

/** GitHub 인증을 마치고 돌아오는 주소. 받은 코드를 로그인 세션으로 바꾼다. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const supabase = await createSessionClient();
  if (!code || !supabase) redirect("/?login=failed#post");

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    console.error("로그인 코드를 확인하지 못했습니다", error.message);
    redirect("/?login=failed#post");
  }

  const cookieStore = await cookies();
  const next = safeNextPath(cookieStore.get(LOGIN_NEXT_COOKIE)?.value);
  cookieStore.delete({ name: LOGIN_NEXT_COOKIE, path: "/auth" });
  redirect(next);
}
