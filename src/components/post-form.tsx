"use client";

import { useActionState, useEffect, useRef } from "react";
import { type PostState, postService } from "@/app/services/actions";
import { LIMITS } from "@/lib/service-input";

const initialState: PostState = { status: "idle" };

export function PostForm() {
  const [state, formAction, pending] = useActionState(postService, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { errors, values } = state;

  useEffect(() => {
    if (state.errors) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    }
  }, [state]);

  const describe = (name: keyof typeof LIMITS) => ({
    id: name,
    name,
    maxLength: LIMITS[name],
    defaultValue: values?.[name],
    "aria-invalid": errors?.[name] ? true : undefined,
    "aria-describedby": errors?.[name] ? `${name}-error` : undefined,
  });

  return (
    <form className="sheet form" action={formAction} ref={formRef} noValidate>
      <div className="field">
        <label htmlFor="url">서비스 주소</label>
        <input
          {...describe("url")}
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="https://example.com"
        />
        <FieldError name="url" message={errors?.url} />
      </div>
      <div className="field">
        <label htmlFor="title">이름</label>
        <input {...describe("title")} type="text" autoComplete="off" />
        <FieldError name="title" message={errors?.title} />
      </div>
      <div className="field">
        <label htmlFor="description">설명</label>
        <textarea {...describe("description")} rows={4} />
        <FieldError name="description" message={errors?.description} />
      </div>
      <button className="btn btn--primary" type="submit" disabled={pending}>
        {pending ? "올리는 중…" : "서비스 올리기"}
      </button>
      <p className="form__help" aria-live="polite">
        {!pending && state.message}
        {!pending && state.status === "saved" && (
          <>
            게시판에 붙였어요. <a href="#board">게시판에서 보기</a>
          </>
        )}
      </p>
    </form>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p className="field__error" id={`${name}-error`}>
      {message}
    </p>
  );
}
