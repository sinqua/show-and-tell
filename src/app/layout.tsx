import type { Metadata } from "next";
import { Black_Han_Sans, League_Gothic, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const display = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--face-hangul-display",
});

const body = Noto_Serif_KR({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--face-hangul-body",
});

const wordmark = League_Gothic({
  weight: "400",
  subsets: ["latin"],
  variable: "--face-wordmark",
});

export const metadata: Metadata = {
  title: "Show and Tell: 만든 웹서비스를 올리고 의견을 받는 곳",
  description:
    "직접 만든 웹서비스의 주소와 설명을 올리면, 다른 사람들이 잘한 점과 제안을 남깁니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${display.variable} ${body.variable} ${wordmark.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
