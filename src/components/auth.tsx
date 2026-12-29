import { signInWithGitHub, signOut } from "@/app/auth/actions";
import { postService } from "@/app/services/actions";
import { ServiceForm } from "@/components/service-form";
import { getViewer } from "@/lib/supabase-server";

export async function NavAuth({ next }: { next: string }) {
  const viewer = await getViewer();

  if (!viewer) {
    return (
      <form action={signInWithGitHub}>
        <input type="hidden" name="next" value={next} />
        <button className="textbtn" type="submit">
          로그인
        </button>
      </form>
    );
  }
  return (
    <form className="nav__viewer" action={signOut}>
      <span className="nav__name">{viewer.name}</span>
      <button className="textbtn" type="submit">
        로그아웃
      </button>
    </form>
  );
}

export async function PostPanel({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [viewer, { login }] = await Promise.all([getViewer(), searchParams]);
  if (viewer) {
    return (
      <ServiceForm action={postService} submitLabel="서비스 올리기" pendingLabel="올리는 중…" />
    );
  }

  return (
    <form className="sheet notice" action={signInWithGitHub}>
      <input type="hidden" name="next" value="/#post" />
      <p className="notice__head">로그인하고 올려주세요</p>
      <p>내가 올린 서비스를 나중에 고치거나 지울 수 있어요.</p>
      {login === "failed" && (
        <p className="notice__error" role="alert">
          로그인하지 못했어요. 다시 시도해 주세요.
        </p>
      )}
      <button className="btn btn--primary" type="submit">
        GitHub로 로그인
      </button>
    </form>
  );
}

export function PostPanelSkeleton() {
  return (
    <div className="sheet notice" role="status">
      <p>불러오는 중…</p>
    </div>
  );
}
