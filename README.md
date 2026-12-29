# Show and Tell

직접 만든 웹서비스의 주소와 설명을 올리면, 다른 사람들이 **잘한 점**과 **제안**으로 반응하는 웹사이트입니다.

Next.js(App Router), React, TypeScript, Supabase를 씁니다.

## 시작하기

Node.js 22 이상을 권장합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`에 Supabase 프로젝트 주소와 공개 키를 넣습니다. 비워 두면 게시판이 빈 상태로 보입니다.

## 데이터베이스

테이블과 권한은 `supabase/migrations`에 있습니다.

- 읽기: 누구나
- 서비스 등록: 로그인한 사람
- 피드백: 익명 가능. 익명 글은 스팸 확인을 거쳐 서버가 저장합니다

## 디자인

기준은 `DESIGN.md`에 있습니다. [hallmark](https://github.com/Nutlope/hallmark) 스킬은 저장소에 포함하지 않으므로, 쓰려면 `skills/hallmark` 폴더를 `.claude/skills/hallmark`에 복사하세요.

## 아직 없는 것

로그인, 서비스 등록, 서비스 상세 화면, 피드백 남기기
