# JISU_PORTFOLIO

포트폴리오 사이트 3개와 목록 화면을 담은 저장소입니다. 각각 독립된 Next.js 프로젝트입니다.

| 사이트 | 폴더 | 브랜치 | 주소 |
|---|---|---|---|
| 포트폴리오 목록 | `sites/home` | `site/home` | 도메인 게시 예정 |
| BRITZ BT3800 | `sites/britz` | `site/britz` | 도메인 게시 예정 |
| 퓨어가든 퓨어글로우 틴트 (준비 중) | `sites/puregarden` | `site/puregarden` | 도메인 게시 예정 |
| 그릭톡 (준비 중) | `sites/greektok` | `site/greektok` | 도메인 게시 예정 |

## 실행

Windows에서는 `start.cmd`를 두 번 누르면 홈과 완성된 사이트가 켜지고 브라우저가 열립니다. 하나만 켜려면:

```bash
cd sites/britz
npm ci
npm run dev
```

## 브랜치

`site/*` → `test` → `main` 순서로 PR을 보냅니다. PR마다 CI가 서식, lint, 타입, 테스트, 빌드, 브라우저 테스트를 확인합니다.

## 보안 점검

커밋 전과 배포 전에 [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)로 점검합니다. 저장소를 받은 뒤 한 번 실행하세요.

```bash
bash .github/scripts/security-setup.sh
```
