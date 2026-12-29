"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { LOGIN_NEXT_COOKIE, safeNextPath } from "@/lib/login-next";
import { createSessionClient } from "@/lib/supabase-server";

export async function signInWithGitHub(formData: FormData) {
  const supabase = await createSessionClient();
  const origin = (await headers()).get("origin");
  if (!supabase || !origin) redirect("/?login=failed#post");

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: { redirectTo: `${origin}/auth/callback` },
  });
  if (error || !data.url) {
    console.error("GitHub 로그인을 시작하지 못했습니다", error);
    redirect("/?login=failed#post");
  }
  // 로그인을 마치면 보던 화면으로 돌아가도록 잠시 기억한다.
  (await cookies()).set(LOGIN_NEXT_COOKIE, safeNextPath(formData.get("next")), {
    httpOnly: true,
    sameSite: "lax",
    secure: origin.startsWith("https:"),
    path: "/auth",
    maxAge: 600,
  });
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/");
}
