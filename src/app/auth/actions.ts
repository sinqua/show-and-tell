"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase-server";

export async function signInWithGitHub() {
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
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/");
}
