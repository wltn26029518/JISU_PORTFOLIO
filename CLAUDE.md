# JISU 포트폴리오

서로 독립된 Next.js 사이트 3개. 사이트끼리 코드를 가져다 쓰지 않는다.

| 폴더 | 브랜치 | 개발 주소 |
|---|---|---|
| `sites/britz` | `site/britz` | localhost:3000 |
| `sites/site-2` | `site/site-2` | localhost:3001 |
| `sites/site-3` | `site/site-3` | localhost:3002 |

## 브랜치

`site/*` → `test` → `main`. 병합은 PR로만 하고, 병합 방식은 merge commit을 쓴다(squash 금지: 오래 쓰는 브랜치라 이력이 어긋난다).

- `site/<이름>`에서는 `sites/<이름>/`만 고친다. CI가 확인한다.
- CI, 문서, 폴더 이름처럼 공통인 변경은 `test`에서 `common/<내용>`을 만들어 `test`로 PR을 보낸다.
- 작업을 시작할 때 `origin/test`를 사이트 브랜치에 병합해 최신으로 맞춘다.
- 사이트 이름을 바꾸면 폴더, 브랜치, `package.json`, `.github/workflows/ci.yml`의 matrix, `.vscode`, 위 표를 함께 바꾼다.

## 작업 순서

1. 시안 확인: Figma 원본과 해당 사이트의 `AGENTS.md`를 읽는다.
2. 구현: 원본 디자인을 유지한다. 재디자인은 요청받았을 때만 한다.
3. 자동 검사: 사이트 폴더에서 `format:check`, `lint`, `typecheck`, `test:run`, `build`, `test:e2e`.
4. 화면 비교: 브라우저 화면을 원본과 비교한다.
5. 보고: 결과와 남은 차이를 알리고, 요청받으면 커밋하고 PR을 보낸다.

## 공개 저장소

토큰, `.env`, 개인정보를 커밋하지 않는다. `archive/`, `media-test/`, `component-contracts-figma/`는 로컬에만 둔다.
