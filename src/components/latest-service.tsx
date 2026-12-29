import Link from "next/link";
import { connection } from "next/server";
import { type BoardService, listServices } from "@/lib/services";

/** 첫 화면에 붙는 가장 최근 서비스. 보여줄 서비스가 없으면 예시를 보여준다. */
export async function LatestService() {
  await connection();

  let service: BoardService | undefined;
  try {
    [service] = await listServices();
  } catch (error) {
    console.error(error);
  }
  if (!service) return <ExampleService />;

  return (
    <figure className="paste" data-slot="hero" data-kind="product">
      <Link
        className="paste__sheets"
        href={`/services/${service.id}`}
        aria-labelledby="latest-title latest-action"
      >
        <div className="sheet paste__service">
          <h2 className="paste__title" id="latest-title">
            {service.title}
          </h2>
          <p className="paste__url">{new URL(service.url).hostname}</p>
          <p className="paste__desc">{service.description}</p>
        </div>
        <div className="sheet sheet--fluoro paste__praise">
          <strong>잘한 점</strong>
          <p>{countLabel(service.praise_count, "마음에 든 점을 적어주세요.")}</p>
        </div>
        <div className="sheet paste__suggest">
          <strong>제안</strong>
          <p>{countLabel(service.suggestion_count, "바꾸면 좋을 점을 적어주세요.")}</p>
        </div>
      </Link>
      <figcaption>
        가장 최근에 올라온 서비스예요. <span id="latest-action">눌러서 의견 남기기</span>
      </figcaption>
    </figure>
  );
}

function countLabel(count: number, emptyText: string) {
  return count > 0 ? `${count}개 붙었어요.` : `아직 없어요. ${emptyText}`;
}

export function LatestServiceSkeleton() {
  return (
    <div className="paste" role="status">
      <div className="paste__sheets">
        <div className="sheet paste__service">
          <p>최근 서비스를 불러오는 중…</p>
        </div>
      </div>
    </div>
  );
}

function ExampleService() {
  return (
    <figure className="paste" data-slot="hero" data-kind="product">
      <div className="paste__sheets">
        <div className="sheet paste__service">
          <h2 className="paste__title">동네 책방 지도</h2>
          <p className="paste__url">bookmap.example.com</p>
          <p className="paste__desc">걸어서 갈 수 있는 작은 책방을 지도에서 찾아줍니다.</p>
        </div>
        <div className="sheet sheet--fluoro paste__praise">
          <strong>잘한 점</strong>
          <p>첫 화면에서 바로 내 주변이 보여요.</p>
        </div>
        <div className="sheet paste__suggest">
          <strong>제안</strong>
          <p>지금 문을 연 곳만 골라볼 수 있으면 좋겠어요.</p>
        </div>
      </div>
      <figcaption>이해를 돕기 위한 예시입니다.</figcaption>
    </figure>
  );
}
