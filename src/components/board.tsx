import Link from "next/link";
import { connection } from "next/server";
import { type BoardService, listServices } from "@/lib/services";

export async function Board() {
  await connection();

  let services: BoardService[];
  try {
    services = await listServices();
  } catch (error) {
    console.error(error);
    return (
      <div className="sheet notice" role="alert">
        <p className="notice__head">목록을 불러오지 못했어요</p>
        <p>잠시 후 새로고침해 주세요.</p>
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="sheet notice">
        <p className="notice__head">첫 자리가 비어 있어요</p>
        <p>
          아직 올라온 서비스가 없습니다. <a href="#post">첫 서비스 올리기</a>
        </p>
      </div>
    );
  }

  return (
    <ul className="cards">
      {services.map((service) => (
        <li className="sheet card" key={service.id}>
          <h3>
            <Link className="card__link" href={`/services/${service.id}`}>{service.title}</Link>
          </h3>
          <p className="card__url">
            <a href={service.url} target="_blank" rel="noopener noreferrer nofollow ugc">
              {new URL(service.url).hostname}
            </a>
          </p>
          <p className="card__desc">{service.description}</p>
          <dl className="card__counts">
            <div>
              <dt>잘한 점</dt>
              <dd>{service.praise_count}</dd>
            </div>
            <div>
              <dt>제안</dt>
              <dd>{service.suggestion_count}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}

export function BoardSkeleton() {
  return (
    <div className="sheet notice" role="status">
      <p>목록을 불러오는 중…</p>
    </div>
  );
}
