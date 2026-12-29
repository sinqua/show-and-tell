import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container gone" id="main">
      <h1>찾는 화면이 없어요</h1>
      <p className="lead">주소가 바뀌었거나 지워진 서비스일 수 있어요.</p>
      <Link className="btn btn--primary" href="/#board">
        게시판으로 가기
      </Link>
    </main>
  );
}
