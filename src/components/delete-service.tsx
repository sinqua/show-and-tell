"use client";

import { useState, useTransition } from "react";
import { deleteService } from "@/app/services/actions";

export function DeleteService({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string>();

  function handleClick() {
    if (!window.confirm("이 서비스를 지울까요? 달린 의견도 함께 지워지고, 되돌릴 수 없어요.")) return;
    setMessage(undefined);
    startTransition(async () => {
      const failure = await deleteService(id);
      startTransition(() => setMessage(failure));
    });
  }

  return (
    <>
      <button className="textbtn" type="button" onClick={handleClick} disabled={pending}>
        {pending ? "지우는 중…" : "지우기"}
      </button>
      {message && <p role="alert">{message}</p>}
    </>
  );
}
