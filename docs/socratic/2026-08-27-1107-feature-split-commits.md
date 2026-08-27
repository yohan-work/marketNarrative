# Socratic: 기능별 커밋 정리

- ID: 2026-08-27-1107-feature-split-commits
- 상태: 완료
- 관련 Handoff: [2026-08-27-1107-feature-split-commits](../handoff/2026-08-27-1107-feature-split-commits.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| 커밋 전 저장소 상태는 무엇이었는가? | 기존 커밋이 없는 `main`이었고 `origin/main`은 사라진 상태였으며, 구현 파일은 모두 미추적(untracked)이었다. | 확인됨 | `git status --short --branch`, `git log --oneline --decorate --all -10` |
| 어떤 경계로 분리하는 것이 자연스러운가? | 실행 골격/디자인 시스템, 시장 도메인 타입·mock data, 탐색 workspace UI, 계획·continuity 기록의 네 묶음이다. | 확인됨 | `package.json`, `tokens.css`, `src/types/market.ts`, `src/data/*`, `src/components/*`, `docs/*`, `.hallmark/*` |
| 기능 커밋이 실제로 분리되었는가? | 세 개의 코드 커밋이 생성되었고 각각 경로가 겹치지 않는다. 문서 커밋은 이 checkpoint와 기존 계획 기록을 별도로 담는다. | 확인됨 | `git log --oneline --decorate -5`, 각 커밋의 `git show --stat` |
| 커밋 후 코드가 유효한가? | TypeScript 타입체크와 Vite production build가 모두 exit 0이다. | 확인됨 | `npm run typecheck`, `npm run build` |

## 판단

- 확인됨:
  - `913529b`는 `.gitignore`, Vite/TypeScript 설정, `index.html`, `public/favicon.svg`, `tokens.css`, `src/index.css`를 포함한다.
  - `3b6a146`는 `src/types/market.ts`와 `src/data/*.ts`의 Narrative/Company/shift 계약과 mock dataset을 포함한다.
  - `acc999a`는 `src/App.tsx`, `src/main.tsx`, `src/components/*`, `src/utils/graphLayout.ts`의 탐색 workspace 동작을 포함한다.
  - 문서 커밋은 `docs/n1.md`, 기존 MVP checkpoint, 이번 커밋 정리 checkpoint, `.hallmark/*`를 포함한다.
- 추론:
  - 초기 저장소에서 각 중간 커밋을 독립 실행 가능하게 만드는 것보다, 변경 책임과 리뷰 단위를 기능별로 명확히 나누는 것이 이번 요청에 더 적합하다. 최종 HEAD에서는 세 코드 묶음이 함께 build 가능함을 확인했다.
- 미확인:
  - 원격 저장소 설정은 `origin/main [gone]`으로 표시되며, 원격 push나 브랜치 정리는 요청 범위에 포함되지 않아 실행하지 않았다.

## 다음 계획

1. 다음 기능 요청 전 `git status --short --branch`와 `git log --oneline --decorate -5`를 확인한다 — 기준 커밋은 `913529b`, `3b6a146`, `acc999a`다 — 확인 방법: working tree가 clean인지 확인.
2. 실제 API 연결 시 `src/types/market.ts`와 `src/data/index.ts`의 mock 계약을 읽고 adapter를 추가한다 — 현재 UI의 데이터 경계를 보존해야 한다 — 확인 방법: 타입체크, build, API adapter fixture 검증.
3. graph 규모를 확장할 때 `src/utils/graphLayout.ts`의 고정 배치를 재검토한다 — 현재 MVP 범위에 맞춘 좌표다 — 확인 방법: 대형 fixture의 overlap 및 responsive QA.

## 중단 또는 방향 전환 조건

- 실제 데이터 schema가 현재 `Narrative`, `Company`, `NarrativeConnection` 계약과 맞지 않으면 UI보다 API adapter와 타입 계약을 먼저 조정한다.
- 원격 push가 필요해지면 `origin/main [gone]`의 원격 상태를 먼저 확인하고 사용자 지시를 받은 뒤 remote/branch 작업을 수행한다.
