export const FEEDBACK_LIMIT = 1000;

export type FeedbackKind = "praise" | "suggestion";

export const KIND_LABEL: Record<FeedbackKind, string> = {
  praise: "잘한 점",
  suggestion: "제안",
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

export function isFeedbackKind(value: unknown): value is FeedbackKind {
  return value === "praise" || value === "suggestion";
}
