export const LOGIN_NEXT_COOKIE = "login-next";

/** 로그인 뒤 돌아갈 주소. 우리 사이트의 정해진 화면만 허용한다. */
export function safeNextPath(value: unknown) {
  return typeof value === "string" && /^\/(services\/[0-9a-f-]{36}(\/edit)?)?(#[a-z]+)?$/i.test(value)
    ? value
    : "/";
}
