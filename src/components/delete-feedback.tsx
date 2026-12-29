"use client";

import { useTransition } from "react";
import { deleteFeedback } from "@/app/services/[id]/actions";

export function DeleteFeedback({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm("이 의견을 지울까요? 되돌릴 수 없어요.")) return;
    startTransition(() => deleteFeedback(id));
  }

  return (
    <button className="textbtn" type="button" onClick={handleClick} disabled={pending}>
      {pending ? "지우는 중…" : "지우기"}
    </button>
  );
}
