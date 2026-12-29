import Link from "next/link";
import { Suspense } from "react";
import { NavAuth, PostPanel, PostPanelSkeleton } from "@/components/auth";
import { Board, BoardSkeleton } from "@/components/board";

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <>
      <header className="nav">
        <div className="container nav__row">
          <Link className="wordmark" href="/">
            Show and Tell
          </Link>
          <nav aria-label="주요 메뉴">
            <a href="#post">서비스 올리기</a>
            <Suspense>
              <NavAuth />
            </Suspense>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero fibre">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>
                만든 걸 붙이면,
                <br />
                의견이 붙어요
              </h1>
              <p className="lead">
                웹서비스 주소와 설명을 올리고, 잘한 점과 제안을 받아보세요.
              </p>
              <div className="actions">
                <a className="btn btn--primary" href="#post">
                  서비스 올리기
                </a>
                <a className="btn btn--secondary" href="#board">
                  게시판 보기
                </a>
              </div>
            </div>

            <figure className="paste" data-slot="hero" data-kind="product">
              <div className="sheet paste__service">
                <h2 className="paste__title">동네 책방 지도</h2>
                <p className="paste__url">bookmap.example.com</p>
                <p className="paste__desc">
                  걸어서 갈 수 있는 작은 책방을 지도에서 찾아줍니다.
                </p>
              </div>
              <div className="sheet sheet--fluoro paste__praise">
                <strong>잘한 점</strong>
                <p>첫 화면에서 바로 내 주변이 보여요.</p>
              </div>
              <div className="sheet paste__suggest">
                <strong>제안</strong>
                <p>지금 문을 연 곳만 골라볼 수 있으면 좋겠어요.</p>
              </div>
              <figcaption>이해를 돕기 위한 예시입니다.</figcaption>
            </figure>
          </div>
        </section>

        <section className="section board" id="board">
          <div className="container">
            <h2>지금 붙어 있는 서비스</h2>
            <Suspense fallback={<BoardSkeleton />}>
              <Board />
            </Suspense>
          </div>
        </section>

        <section className="section band">
          <div className="container">
            <div className="split-head">
              <h2>피드백은 두 가지만</h2>
              <p className="lead">로그인하지 않아도 남길 수 있어요.</p>
            </div>
            <div className="kinds">
              <div className="sheet sheet--fluoro kinds__praise">
                <h3>잘한 점</h3>
                <p>계속 지켰으면 하는 것을 적어요. 어느 화면이 왜 좋았는지까지.</p>
              </div>
              <div className="sheet kinds__suggest">
                <h3>제안</h3>
                <p>막힌 곳과, 이렇게 바꾸면 좋겠다는 생각을 함께 적어요.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section post" id="post">
          <div className="container post__grid">
            <div>
              <h2>내 서비스 붙이기</h2>
              <p className="lead">주소, 이름, 설명이면 충분해요.</p>
            </div>
            <Suspense fallback={<PostPanelSkeleton />}>
              <PostPanel searchParams={searchParams} />
            </Suspense>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="container foot__row">
          <p className="wordmark wordmark--mast">Show and Tell</p>
          <ul>
            <li>
              <a href="#board">게시판 보기</a>
            </li>
            <li>
              <a href="https://github.com/sinqua/show-and-tell">소스 코드</a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
