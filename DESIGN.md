# Design: show-and-tell

이 프로젝트의 디자인 기준. 새 화면은 이 파일을 먼저 읽고 같은 체계를 쓴다. 바꿀 때는 이 파일을 먼저 고친다.

## System
- Skill: [Nutlope/hallmark](https://github.com/Nutlope/hallmark) v2.0.0
- Genre: playful
- Shape of the first page: Catalogue
- Theme: Paste-up (크라프트지 게시판에 종이를 붙인 느낌)
- Axes: mid/display-condensed/chromatic-yellow · posture: committed

## Tokens
색, 글꼴, 간격은 모두 `src/app/tokens.css`가 원본이다. 다른 파일에 색이나 글꼴 값을 직접 쓰지 않는다.
- `--color-paper`: 게시판(크라프트지) · `--color-paper-3`: 그 위에 붙는 흰 종이
- `--color-ink`: 글씨와 어두운 띠
- `--color-accent`: 형광 노랑. 종이와 주요 버튼의 바탕에만 쓰고 글씨색으로는 쓰지 않는다

## Type
원래 테마의 League Gothic과 Newsreader에는 한글이 없어 한글 글꼴로 바꿨다.
- 제목: Black Han Sans (`--font-display`) · 본문과 버튼: Noto Serif KR (`--font-body`)
- 로고: League Gothic (`--font-wordmark`), 로고에만 쓴다
- 한글은 단어 단위로 줄을 바꾼다 (`word-break: keep-all`)

## Surfaces
- 내용은 `.sheet` 위에 놓는다. 모서리는 각지게, 종이 안에 종이를 넣지 않는다
- 기울기는 0.5~2도, 한 화면에 세 장까지. 입력창과 긴 글은 기울이지 않는다
- 서비스 종이는 어디를 눌러도 상세 화면으로 간다. 바깥 주소 링크만 따로 눌린다
- 첫 화면에는 가장 최근 서비스를 붙인다. 서비스가 없을 때만 예시를 쓴다
- 잘한 점은 형광 노랑 종이, 제안은 흰 종이로 구분하고 이름을 꼭 함께 적는다

## Controls
- Primary: 형광 노랑, 각진 모서리, 높이 48px, 4px 잉크 그림자
- Secondary: 흰 종이, 나머지는 같다

## Motion
- 버튼이 눌리는 움직임만 쓴다. 등장 효과는 없다

## Copy
- 없는 숫자, 후기, 로고를 지어내지 않는다. 예시는 예시라고 밝힌다
- 제목 위의 작은 라벨, 가운뎃점으로 이은 정보, 링크 끝 화살표, 아이콘 대신 쓴 이모지는 쓰지 않는다
