export const LIMITS = { url: 2000, title: 60, description: 500 } as const;

export type ServiceInput = { url: string; title: string; description: string };
export type ServiceErrors = Partial<Record<keyof ServiceInput, string>>;

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

/** `example.com`처럼 적어도 받아 주고, 웹 주소가 아니면 null을 돌려준다. */
function normalizeUrl(value: string) {
  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  if (/\s/.test(candidate) || !URL.canParse(candidate)) return null;

  const url = new URL(candidate);
  const isWeb = url.protocol === "https:" || url.protocol === "http:";
  if (!isWeb || url.username || url.password || !url.hostname.includes(".")) return null;
  return url.href;
}

/** 양식 내용을 검사한다. values는 오류가 있을 때 입력칸에 다시 채울 원래 값이다. */
export function parseServiceInput(formData: FormData) {
  const values: ServiceInput = {
    url: text(formData, "url"),
    title: text(formData, "title"),
    description: text(formData, "description"),
  };
  const errors: ServiceErrors = {};

  const url = normalizeUrl(values.url);
  if (!values.url) errors.url = "서비스 주소를 적어주세요.";
  else if (!url) errors.url = "주소를 확인해 주세요. 예: https://example.com";
  else if (url.length > LIMITS.url) errors.url = "주소가 너무 길어요.";

  if (!values.title) errors.title = "이름을 적어주세요.";
  else if (values.title.length > LIMITS.title)
    errors.title = `이름은 ${LIMITS.title}자까지 적을 수 있어요.`;

  if (!values.description) errors.description = "설명을 적어주세요.";
  else if (values.description.length > LIMITS.description)
    errors.description = `설명은 ${LIMITS.description}자까지 적을 수 있어요.`;

  const input =
    url && Object.keys(errors).length === 0 ? { ...values, url } : null;
  return { values, errors, input };
}
