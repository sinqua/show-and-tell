"use client";

import { type FormEvent, useState } from "react";

export function PostForm() {
  const [message, setMessage] = useState("");

  // TODO: 로그인과 등록 기능을 만들 때 서버 액션으로 바꾼다.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("아직 저장되지 않았어요. 등록 기능은 준비 중입니다.");
  }

  return (
    <form className="sheet form" data-endpoint="" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="url">서비스 주소</label>
        <input
          id="url"
          name="url"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="https://example.com"
          pattern="https?://.+"
          maxLength={2000}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="title">이름</label>
        <input id="title" name="title" type="text" autoComplete="off" maxLength={60} required />
      </div>
      <div className="field">
        <label htmlFor="description">설명</label>
        <textarea id="description" name="description" rows={4} maxLength={500} required />
      </div>
      <button className="btn btn--primary" type="submit">
        서비스 올리기
      </button>
      <p className="form__help" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
