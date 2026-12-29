# JISU 포트폴리오

한 도메인에서 보이는 포트폴리오 사이트들(지금 3개)과 목록 화면(home). 목록에는 10개 자리가 있고, 4~10번은 정해지면 사이트를 추가한다. 각각 독립된 Next.js 프로젝트이고, 사이트끼리 코드를 가져다 쓰지 않는다.

| 폴더 | 브랜치 | 도메인 안의 주소 | 개발 주소 |
|---|---|---|---|
| `sites/home` | `site/home` | `/` | localhost:3003 |
| `sites/britz` | `site/britz` | `/britz` | localhost:3000/britz |
| `sites/puregarden` | `site/puregarden` | `/puregarden` | localhost:3001/puregarden |
| `sites/greektok` | `site/greektok` | `/greektok` | localhost:3002/greektok |

`start.cmd`(바탕화면 "포트폴리오 열기")가 home과 완성된 사이트를 함께 켠다. 홈 목록에 링크를 추가하면 `tools/start.cjs`의 `SITES`에도 넣는다.

## 주소

- home이 `/britz` 같은 요청을 각 사이트로 넘긴다(`sites/home/src/lib/zones.ts`). home에서 눌러 들어가려면 그 사이트의 개발 서버도 켜야 한다.
- 각 사이트의 앞 주소는 `src/lib/base-path.ts`에만 적는다. `public/`의 이미지는 `asset("/파일")`로 쓴다. `Link`와 `router`에는 앞 주소를 붙이지 않는다.
- 목록은 `sites/home/src/lib/portfolio.ts`에서 고친다. `href`가 없으면 준비 중으로 보인다.
- 배포 서비스는 미정이다. 배포할 때 home에 `BRITZ_URL`, `PUREGARDEN_URL`, `GREEKTOK_URL`을 넣는다. 없으면 localhost로 넘긴다.

## 브랜치

`site/*` → `test` → `main`. 병합은 PR로만 하고, 병합 방식은 merge commit을 쓴다(squash 금지: 오래 쓰는 브랜치라 이력이 어긋난다).

- `site/<이름>`에서는 `sites/<이름>/`만 고친다. CI가 확인한다.
- CI, 문서, 폴더 이름처럼 공통인 변경은 `test`에서 `common/<내용>`을 만들어 `test`로 PR을 보낸다.
- 작업을 시작할 때 `origin/test`를 사이트 브랜치에 병합해 최신으로 맞춘다.
- 사이트 이름을 바꾸면 폴더, 브랜치, `package.json`, `src/lib/base-path.ts`, e2e와 playwright 주소, home의 `zones.ts`, `.github/workflows/ci.yml`의 matrix, `.vscode`, 위 표를 함께 바꾼다.

## 작업 순서

1. 시안 확인: Figma 원본과 해당 사이트의 `AGENTS.md`를 읽는다.
2. 구현: 원본 디자인을 유지한다. 재디자인은 요청받았을 때만 한다.
3. 자동 검사: 사이트 폴더에서 `format:check`, `lint`, `typecheck`, `test:run`, `build`, `test:e2e`.
4. 화면 비교: 브라우저 화면을 원본과 비교한다.
5. 보안 점검: 커밋할 때 자동으로 돈다(아래). 막히면 고치고 다시 커밋한다.
6. 보고: 결과와 남은 차이를 알리고, 요청받으면 커밋하고 PR을 보낸다.

## 보안 점검

저장소를 새로 받으면 `bash .github/scripts/security-setup.sh`를 한 번 실행한다. `.githooks/`나 점검 스크립트가 바뀌었을 때도 다시 실행한다(훅은 `.git/hooks`의 복사본으로 돈다).

| 시점 | 하는 일 |
|---|---|
| 커밋 전 (`.githooks/pre-commit`) | 비밀 정보 검사 → Cloudflare `security-audit` 변경분 점검. high 이상이면 커밋을 막는다 |
| PR, 배포 전 (CI `Security`) | 비밀 정보 검사, 의존성의 알려진 취약점 검사. high 이상이면 막는다 |

- 변경분 점검은 이 컴퓨터의 Claude Code가 읽기 전용으로 한다. 몇 분 걸릴 수 있으니 Claude가 커밋할 때는 백그라운드로 실행한다. 문서와 테스트만 바뀐 커밋은 건너뛴다.
- `--no-verify`는 사용자가 직접 요청할 때만 쓴다. 점검이 실행되지 못한 것은 통과가 아니다.
- 잘못 짚은 결과라도 규칙을 끄지 말고 사용자에게 알린다.
- 배포 job을 만들면 `ci-ok`를 `needs`에 넣는다.

## 공개 저장소

토큰, `.env`, 개인정보를 커밋하지 않는다. `archive/`, `media-test/`, `component-contracts-figma/`는 로컬에만 둔다.
