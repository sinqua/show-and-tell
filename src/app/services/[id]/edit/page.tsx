import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { signInWithGitHub } from "@/app/auth/actions";
import { updateService } from "@/app/services/actions";
import { ServiceForm } from "@/components/service-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getService } from "@/lib/services";
import { getViewer } from "@/lib/supabase-server";

type Props = PageProps<"/services/[id]/edit">;

export const metadata: Metadata = { title: "서비스 수정 | Show and Tell" };

export default function EditServicePage({ params }: Props) {
  return (
    <Suspense>
      <EditService params={params} />
    </Suspense>
  );
}

async function EditService({ params }: Pick<Props, "params">) {
  const { id } = await params;
  await connection();
  const [service, viewer] = await Promise.all([getService(id), getViewer()]);
  if (!service) notFound();

  const detailPath = `/services/${service.id}`;
  const editPath = `${detailPath}/edit`;
  if (viewer && viewer.id !== service.owner_id) redirect(detailPath);

  return (
    <>
      <SiteHeader next={editPath} />
      <main id="main">
        <section className="detail">
          <div className="container">
            <div className="edit">
              <h1>서비스 수정</h1>
              {viewer ? (
                <ServiceForm
                  action={updateService.bind(null, service.id)}
                  initialValues={{
                    url: service.url,
                    title: service.title,
                    description: service.description,
                  }}
                  submitLabel="저장하기"
                  pendingLabel="저장하는 중…"
                />
              ) : (
                <form className="sheet form" action={signInWithGitHub}>
                  <input type="hidden" name="next" value={editPath} />
                  <p>올린 사람만 수정할 수 있어요. 먼저 로그인해 주세요.</p>
                  <button className="btn btn--primary" type="submit">
                    GitHub로 로그인
                  </button>
                </form>
              )}
              <p className="edit__back">
                <Link href={detailPath}>수정하지 않고 돌아가기</Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
