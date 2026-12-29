"use client";

import { useActionState, useEffect, useRef } from "react";
import { type FeedbackState, postFeedback } from "@/app/services/[id]/actions";
import { FEEDBACK_LIMIT } from "@/lib/feedback";

const initialState: FeedbackState = { status: "idle" };

export function FeedbackForm({ serviceId, note }: { serviceId: string; note: string }) {
  const [state, formAction, pending] = useActionState(
    postFeedback.bind(null, serviceId),
    initialState,
  );
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const isSuggestion = state.values?.kind === "suggestion";

  useEffect(() => {
    if (state.bodyError) bodyRef.current?.focus();
  }, [state]);

  return (
    <form className="sheet form" action={formAction} noValidate>
      {/* 다시 그릴 때 고른 종류가 유지되도록 key로 초기값을 바꾼다 */}
      <fieldset className="seg" key={isSuggestion ? "suggestion" : "praise"}>
        <legend>어떤 의견인가요?</legend>
        <input type="radio" name="kind" id="kind-praise" value="praise" defaultChecked={!isSuggestion} />
        <label htmlFor="kind-praise">잘한 점</label>
        <input type="radio" name="kind" id="kind-suggestion" value="suggestion" defaultChecked={isSuggestion} />
        <label htmlFor="kind-suggestion">제안</label>
      </fieldset>
      <div className="field">
        <label htmlFor="body">내용</label>
        <textarea
          id="body"
          name="body"
          rows={5}
          maxLength={FEEDBACK_LIMIT}
          defaultValue={state.values?.body}
          ref={bodyRef}
          aria-invalid={state.bodyError ? true : undefined}
          aria-describedby={state.bodyError ? "body-error" : undefined}
        />
        {state.bodyError && (
          <p className="field__error" id="body-error">
            {state.bodyError}
          </p>
        )}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">비워 두세요</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p>{note}</p>
      <button className="btn btn--primary" type="submit" disabled={pending}>
        {pending ? "남기는 중…" : "의견 남기기"}
      </button>
      <p className="form__help" aria-live="polite">
        {!pending && (state.status === "saved" ? "의견을 붙였어요. 고맙습니다." : state.message)}
      </p>
    </form>
  );
}
