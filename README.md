# Show and Tell

직접 만든 웹서비스의 주소와 설명을 올리면, 다른 사람들이 **잘한 점**과 **제안**으로 반응하는 웹사이트입니다.

Next.js(App Router), React, TypeScript, Supabase를 씁니다.

## 시작하기

Node.js 26을 씁니다. Vercel에서도 같은 버전으로 돕니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`에 Supabase 프로젝트 주소와 공개 키를 넣습니다. 비워 두면 게시판이 빈 상태로 보입니다.

## GitHub 로그인 설정

1. GitHub의 Settings > Developer settings > OAuth Apps에서 앱을 만듭니다. Authorization callback URL은 `https://<프로젝트 ID>.supabase.co/auth/v1/callback`입니다.
2. Supabase 대시보드의 Authentication > Sign In / Providers > GitHub를 켜고 Client ID와 Client Secret을 넣습니다.
3. Authentication > URL Configuration의 Redirect URLs에 `http://localhost:3000/auth/callback`을 추가합니다. 배포하면 배포 주소의 `/auth/callback`도 추가합니다.

## 데이터베이스

테이블과 권한은 `supabase/migrations`에 있습니다.

- 읽기: 누구나
- 서비스 등록: 로그인한 사람
- 피드백: 익명 가능. 익명 글은 서버가 `SUPABASE_SECRET_KEY`로 저장하며, 한 사람이 10분에 5개까지 남길 수 있습니다. 키가 없으면 로그인한 사람만 남길 수 있습니다

## 디자인

기준은 `DESIGN.md`에 있습니다. [hallmark](https://github.com/Nutlope/hallmark) 스킬은 저장소에 포함하지 않으므로, 쓰려면 `skills/hallmark` 폴더를 `.claude/skills/hallmark`에 복사하세요.

## 아직 없는 것

신고와 숨기기, 게시판 더 보기
