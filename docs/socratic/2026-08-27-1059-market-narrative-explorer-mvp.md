# Socratic: Market Narrative Explorer MVP

- ID: 2026-08-27-1059-market-narrative-explorer-mvp
- 상태: 완료
- 관련 Handoff: [2026-08-27-1059-market-narrative-explorer-mvp](../handoff/2026-08-27-1059-market-narrative-explorer-mvp.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| 구현 전 repository에 보존해야 할 기존 stack이 있는가? | 기존 application code, `package.json`, CSS, README는 없었고 `docs/n1.md`만 존재했다. | 확인됨 | `find . -maxdepth 3 -type f`, `git status --short --branch` |
| 제품의 핵심 정보 구조는 무엇인가? | Narrative를 중심에 두고 Company, Catalyst, Risk, Related Narrative로 drill-down하는 구조다. | 확인됨 | `docs/n1.md` 1–3, 6–10, 22–24절 |
| MVP에서 실제 금융 API가 필요한가? | 아니다. 현실적인 mock data로 UX와 정보 구조를 검증하고 실시간 API/로그인/DB/추천은 제외한다. | 확인됨 | `docs/n1.md` 0, 12, 25절 |
| 초기 화면과 필수 탐색 흐름은 무엇인가? | `AI Infrastructure`를 기본 선택하고, graph node/left list/Inspector/검색/What Changed를 통해 Narrative와 Company를 교차 탐색한다. | 확인됨 | `docs/n1.md` 5–11, 16–18, 22절 |
| 반응형에서 지켜야 할 조건은 무엇인가? | Desktop 우선이며 1024px 이하에서 Inspector drawer, mobile에서 Narrative List → Graph → Inspector 순서가 필요하다. | 확인됨 | `docs/n1.md` 3, 15절 |
| 구현 결과가 타입/빌드 수준에서 유효한가? | 타입체크와 production build가 모두 exit 0으로 완료됐다. | 확인됨 | `npm run typecheck`, `npm run build` |
| 실제 브라우저에서 핵심 interaction이 동작하는가? | NVDA 선택, AI Compute 전환, VRT 검색 선택, What Changed의 Nuclear Energy 전환, hover dimming, Ctrl+K/Escape, mobile drawer를 확인했다. | 확인됨 | Playwright snapshot/interaction 결과, `output/playwright/desktop-final.png`, `output/playwright/mobile-414-inspector.png` |
| 현재 데이터가 API 교체에 적합하게 분리됐는가? | `src/types/market.ts`, `src/data/*.ts`, `src/data/index.ts`에 domain model과 lookup map이 분리돼 있다. | 확인됨 | 해당 경로와 `src/App.tsx` import 구조 |

## 판단

- 확인됨:
  - `src/App.tsx`가 selection, search, changes, Inspector drawer 상태를 조합하고 UI data는 `src/data`에서 가져온다.
  - `src/components/graph/NarrativeGraph.tsx`와 custom node 3종이 React Flow 기반 graph navigation을 제공한다.
  - `src/components/inspector/Inspector.tsx`가 Narrative/Company 두 정보 surface를 같은 패널에서 전환한다.
  - `src/components/search/CommandPalette.tsx`가 click, Ctrl/⌘+K, Arrow Up/Down, Enter, Escape를 처리한다.
  - `src/index.css`와 `tokens.css`가 Cobalt visual token, responsive breakpoint, focus/reduced-motion 규칙을 갖는다.
- 추론:
  - Cobalt와 `Map / Diagram` 조합이 institutional research workspace라는 명세의 technical/utilitarian tone과 가장 잘 맞는다고 판단했다.
  - `Ft4 Dense typographic`은 별도 marketing footer 대신 viewport 하단 status strip으로 축약했다.
- 미확인:
  - 실제 금융 데이터 제공자의 schema, freshness, 인증 방식은 이번 범위 밖이라 확인하지 않았다.
  - 실사용자 대상 usability study와 실제 API latency는 확인하지 않았다.

## 다음 계획

1. 실제 데이터 연결 시 `src/data/index.ts`의 lookup 계약을 유지한 채 API adapter를 추가한다 — 현재 UI가 mock array와 Map 계약에 의존함 — 확인 방법: adapter mock test와 `npm run build`.
2. API 연결 후 `src/types/market.ts`의 score/stage provenance를 확장한다 — 현재 score는 mock signal임 — 확인 방법: provenance label이 Inspector에 노출되는지 브라우저 확인.
3. 필요 시 graph layout을 데이터 규모에 맞춰 viewport-aware layout으로 교체한다 — 현재 `src/utils/graphLayout.ts`는 MVP의 4개 related/최대 6개 company 배치에 맞춤 — 확인 방법: 20개 이상 연결 회사 fixture로 overlap QA.

## 중단 또는 방향 전환 조건

- 실제 데이터가 현재 `Narrative`, `Company`, `NarrativeConnection` 계약과 맞지 않으면 API adapter를 먼저 정리하고 UI 변경 여부를 재검토한다.
- 연결 회사 수가 현재 고정 배치의 가독성을 해치면 `src/utils/graphLayout.ts`와 mobile navigation 우선순위를 재설계한다.
- 실제 사용자가 score/stage를 투자 추천으로 오해하면 status strip와 Inspector의 disclosure copy를 강화한다.
