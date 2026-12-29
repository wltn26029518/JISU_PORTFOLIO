# JISU_PORTFOLIO

포트폴리오 사이트 3개와 목록 화면을 담은 저장소입니다. 각각 독립된 Next.js 프로젝트입니다.

| 사이트 | 폴더 | 브랜치 | 개발 주소 |
|---|---|---|---|
| 포트폴리오 목록 | `sites/home` | `site/home` | http://localhost:3003 |
| BRITZ BT3800 | `sites/britz` | `site/britz` | http://localhost:3000/britz |
| 준비 중 | `sites/site-2` | `site/site-2` | http://localhost:3001/site-2 |
| 준비 중 | `sites/site-3` | `site/site-3` | http://localhost:3002/site-3 |

## 실행

```bash
cd sites/britz
npm ci
npm run dev
```

## 브랜치

`site/*` → `test` → `main` 순서로 PR을 보냅니다. PR마다 CI가 서식, lint, 타입, 테스트, 빌드, 브라우저 테스트를 확인합니다.
