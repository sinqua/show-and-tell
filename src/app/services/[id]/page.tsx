import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { signInWithGitHub } from "@/app/auth/actions";
import { DeleteFeedback } from "@/components/delete-feedback";
import { DeleteService } from "@/components/delete-service";
import { FeedbackForm } from "@/components/feedback-form";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { type FeedbackKind, KIND_LABEL } from "@/lib/feedback";
import { type Feedback, getService, listFeedback, type Service } from "@/lib/services";
import { canPostAnonymously } from "@/lib/supabase-admin";
import { getViewer, type Viewer } from "@/lib/supabase-server";

type Props = PageProps<"/services/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  await connection();
  const service = await getService(id);
  if (!service) return { title: "서비스를 찾을 수 없어요 | Show and Tell" };
  return {
    title: `${service.title} | Show and Tell`,
    description: service.description.replace(/\s+/g, " ").slice(0, 150),
  };
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense>
      <ServiceDetail params={params} />
    </Suspense>
  );
}

const dateFormat = new Intl.DateTimeFormat("ko-KR", {
  dateStyle: "long",
  timeZone: "Asia/Seoul",
});

async function ServiceDetail({ params }: Pick<Props, "params">) {
  const { id } = await params;
  await connection();
  const [service, viewer] = await Promise.all([getService(id), getViewer()]);
  if (!service) notFound();

  const [praise, suggestions] = await Promise.all([
    listFeedback(service.id, "praise"),
    listFeedback(service.id, "suggestion"),
  ]);

  return (
    <>
      <SiteHeader next={`/services/${service.id}`} />
      <main id="main">
        <section className="detail">
          <div className="container detail__grid">
            <div className="detail__text">
              <h1>{service.title}</h1>
              <p className="detail__desc">{service.description}</p>
              <a
                className="btn btn--secondary"
                href={service.url}
                target="_blank"
                rel="noopener noreferrer nofollow ugc"
              >
                서비스 열기
              </a>
              <p className="detail__url">{service.url}</p>
              <p className="detail__date">
                <time dateTime={service.created_at}>
                  {dateFormat.format(new Date(service.created_at))}
                </time>
                에 올렸어요
              </p>
              {viewer?.id === service.owner_id && (
                <div className="detail__owner">
                  <Link className="textbtn" href={`/services/${service.id}/edit`}>
                    수정하기
                  </Link>
                  <DeleteService id={service.id} />
                </div>
              )}
            </div>
            <FeedbackPanel serviceId={service.id} viewer={viewer} />
          </div>
        </section>

        <div className="container lists">
          <FeedbackList kind="praise" items={praise} service={service} viewer={viewer} />
          <FeedbackList kind="suggestion" items={suggestions} service={service} viewer={viewer} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

function FeedbackPanel({ serviceId, viewer }: { serviceId: string; viewer: Viewer | null }) {
  if (viewer) {
    return <FeedbackForm serviceId={serviceId} note="내가 남긴 의견은 나중에 지울 수 있어요." />;
  }
  if (canPostAnonymously()) {
    return (
      <FeedbackForm
        serviceId={serviceId}
        note="로그인하지 않으면 익명으로 남고, 나중에 직접 지울 수 없어요."
      />
    );
  }
  return (
    <form className="sheet form" action={signInWithGitHub}>
      <input type="hidden" name="next" value={`/services/${serviceId}`} />
      <p>지금은 로그인한 뒤에 의견을 남길 수 있어요.</p>
      <button className="btn btn--primary" type="submit">
        GitHub로 로그인
      </button>
    </form>
  );
}

function FeedbackList({
  kind,
  items,
  service,
  viewer,
}: {
  kind: FeedbackKind;
  items: Feedback[];
  service: Service;
  viewer: Viewer | null;
}) {
  return (
    <section className={kind === "praise" ? "sheet sheet--fluoro list" : "sheet list"}>
      <h2>{KIND_LABEL[kind]}</h2>
      {items.length === 0 ? (
        <p>
          {kind === "praise"
            ? "아직 없어요. 마음에 든 점을 먼저 적어주세요."
            : "아직 없어요. 바꾸면 좋을 점을 먼저 적어주세요."}
        </p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <p className="list__body">{item.body}</p>
              <div className="list__meta">
                <span>{authorLabel(item, service)}</span>
                <time dateTime={item.created_at}>
                  {dateFormat.format(new Date(item.created_at))}
                </time>
                {viewer && item.author_id === viewer.id && <DeleteFeedback id={item.id} />}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function authorLabel(item: Feedback, service: Service) {
  if (!item.author_id) return "익명";
  return item.author_id === service.owner_id ? "만든 사람" : "로그인 사용자";
}
