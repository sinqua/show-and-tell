import Link from "next/link";
import { Suspense } from "react";
import { NavAuth } from "@/components/auth";

/** next: 머리글에서 로그인한 뒤 돌아올 주소 */
export function SiteHeader({ next }: { next: string }) {
  return (
    <header className="nav">
      <div className="container nav__row">
        <Link className="wordmark" href="/">
          Show and Tell
        </Link>
        <nav aria-label="주요 메뉴">
          <Link href="/#post">서비스 올리기</Link>
          <Suspense>
            <NavAuth next={next} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container foot__row">
        <p className="wordmark wordmark--mast">Show and Tell</p>
        <ul>
          <li>
            <Link href="/#board">게시판 보기</Link>
          </li>
          <li>
            <a href="https://github.com/sinqua/show-and-tell">소스 코드</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
