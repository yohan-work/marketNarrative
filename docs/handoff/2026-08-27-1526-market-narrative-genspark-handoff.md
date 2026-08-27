# Handoff: Market Narrative 전체 작업 통합 기록 및 Genspark 전달본

- ID: 2026-08-27-1526-market-narrative-genspark-handoff
- 상태: 부분 완료
- 기록 시각: 2026-08-27 15:26 KST
- 관련 Socratic: [2026-08-27-1526-market-narrative-genspark-handoff](../socratic/2026-08-27-1526-market-narrative-genspark-handoff.md)

이 문서는 2026-08-27 오후 기준으로 `marketNarrative` 저장소에서 진행된 전체 작업을 하나로 합친 전달 문서다. 이후 작업자는 이 문서와 [`docs/n3.md`](../n3.md)를 먼저 읽고, 기존 화면 보존 경계를 지킨 뒤 다음 작업을 이어간다.

## 목표와 결과

- 목표: 시장 내러티브를 탐색하는 기존 `Market Narrative Pulse`를 유지하면서, 역사적 시장 이벤트를 시간축으로 재생하는 `MARKET TIME MACHINE`을 새 버전으로 추가한다.
- 사용자 제약: 기존 자료·화면·데이터를 지우지 않는다. 새 버전은 메뉴 하나로 진입할 수 있어야 한다.
- 현재 결과: 기존 Pulse가 기본 진입점으로 열리고, 우측 상단 `Menu`에서 `Market Time Machine`으로 전환된다.
- 현재 완성도: n3의 mock historical replay MVP는 구현·검증 완료. 실제 웹/시장 데이터 연결은 아직 하지 않았다.

## 1. 작업의 전체 흐름

### 1.1 n1 — Market Narrative Explorer MVP

기준 문서는 [`docs/n1.md`](../n1.md)다. 초기 제품은 공개시장 내러티브를 탐색하는 연구 workspace였다.

- 3열 workspace: Left Narrative Explorer / Main Narrative Graph / Right Inspector.
- React Flow 기반 내러티브·기업 관계 그래프.
- 내러티브 선택, 기업 선택, hover/focus, inspector drawer, 검색 Command Palette.
- Narrative Momentum, What Changed?, timeframe snapshot, mock dataset.
- 기존 데이터와 컴포넌트는 현재도 다음 경로에 남아 있다.
  - `src/data/companies.ts`
  - `src/data/narratives.ts`
  - `src/data/shifts.ts`
  - `src/data/timeline.ts`
  - `src/components/layout/`
  - `src/components/narrative/`
  - `src/components/graph/`
  - `src/components/inspector/`
  - `src/components/search/`
  - `src/utils/graphLayout.ts`

### 1.2 n2 — Market Narrative Pulse v2

기준 문서는 [`docs/n2.md`](../n2.md)다. 정적인 dashboard보다 공간적이고 빠르게 시장 변화를 읽는 화면으로 개선했다.

- 제품 명칭을 `Market Narrative Pulse`로 정리.
- React Flow 그래프를 시장 map/stage처럼 보이도록 재구성.
- Narrative node, company node, secondary narrative node의 시각적 계층 추가.
- `What is moving the market?` changes panel 추가.
- 1D / 1W / 1M / 3M timeframe controls와 timeline snapshot 연결.
- inspector를 drawer/panel 형태로 정리.
- Cobalt 토큰, graphite surface, reduced-motion 규칙, keyboard shortcut을 적용.
- 기존 Pulse는 현재 `src/legacy/MarketNarrativePulse.tsx`에서 기존 data/component를 사용한다.

### 1.3 n3 — Market Time Machine Interactive Replay MVP

기준 문서는 [`docs/n3.md`](../n3.md)다. 핵심 발상은 차트가 아니라 시간에 따라 시장 전체가 반응하는 `Interactive Market Replay`다.

- 서비스명: `MARKET TIME MACHINE`.
- 4개 historical event:
  - 2020 COVID Crash
  - 2008 Financial Crisis
  - 2022 Rate Shock
  - 2023 AI Boom
- 7개 asset node:
  - S&P 500
  - NASDAQ
  - GOLD
  - OIL
  - US TREASURY
  - VIX
  - USD
- selector 화면에서 이벤트를 선택한다.
- replay 화면의 `Market Stage`에서 자산 node 위치·크기·방향이 snapshot에 따라 바뀐다.
- `Play / Pause / Replay`, `Restart`, `0.5× / 1× / 2×`, range scrubber를 제공한다.
- historical event marker와 story caption을 표시한다.
- COVID replay는 `Mar 23, 2020 — Fed announces expanded asset purchases`를 turning point로 표시한다.
- asset node 클릭 시 설명·current move·sparkline·start/low/high/range detail을 연다.
- `Space`, `ArrowLeft`, `ArrowRight`, `Escape` keyboard interaction을 구현했다.
- 모바일에서는 stage/story/detail이 겹치지 않도록 responsive 규칙을 적용했다.

### 1.4 사용자 추가 요구 — 기존 화면 보존 및 메뉴 분리

사용자의 요구는 다음과 같다.

> 이 버전은 메뉴 하나 만들어서 거기 넣어줘 기존 자료 지우지말고

반영 결과:

- 기본 화면은 기존 `Market Narrative Pulse`로 유지.
- `AppMenu`가 공통 fixed menu로 존재.
- 메뉴 항목:
  - `Market Narrative Pulse` — Spatial research map
  - `Market Time Machine` — Historical market replay
- 기존 `src/data`와 기존 production component directory를 삭제하지 않았다.
- 기존 `App` 로직은 `src/legacy/MarketNarrativePulse.tsx`에 보존하고, `src/App.tsx`는 두 화면을 선택하는 router 역할만 한다.
- 새 Time Machine 화면은 `src/components/replay/MarketTimeMachine.tsx`로 분리했다.

## 2. 현재 사용자 흐름

```text
브라우저 진입
  ↓
기존 Market Narrative Pulse (기본 화면)
  ↓ Menu
Market Time Machine selector
  ↓ event 선택
Replay 화면
  ├─ Market Stage asset motion
  ├─ Play / Pause / Restart / speed
  ├─ event marker / story phase
  ├─ timeline scrub
  └─ asset detail
```

## 변경 사항

### 3.1 앱 진입 및 기존 화면 보존

- [`src/App.tsx`](../../src/App.tsx): `activeView`를 `'pulse' | 'time-machine'`으로 관리한다. 기본값은 `'pulse'`다. `AppMenu`의 선택에 따라 두 화면 중 하나만 렌더링한다.
- [`src/components/AppMenu.tsx`](../../src/components/AppMenu.tsx): 공통 메뉴. `role="menu"`, `menuitemradio`, checked 상태를 사용한다.
- [`src/legacy/MarketNarrativePulse.tsx`](../../src/legacy/MarketNarrativePulse.tsx): 기존 `src/App.tsx` 구현을 wrapper 안에 보존한 화면. 기존 `companyByTicker`, `narrativeById`, `narratives`, `narrativeShifts`, `AppHeader`, `NarrativeExplorer`, `NarrativeGraph`, `Inspector`, `CommandPalette`, `StatusBar`를 그대로 사용한다.
- `src/main.tsx`: React Flow stylesheet와 `src/index.css`를 계속 import한다.

### 3.2 Replay domain model

- [`src/types/market.ts`](../../src/types/market.ts): 기존 graph type 뒤에 replay type을 추가했다.
  - `ReplayAssetId`
  - `ReplayAssetDefinition`
  - `AssetSnapshot`
  - `MarketSnapshot`
  - `HistoricalEvent`
  - `ReplayPhase`
  - `HistoricalReplay`
  - `ReplayAssetMotion`
- [`src/data/replay.ts`](../../src/data/replay.ts): 7개 asset definition, 4개 replay, snapshot/event/phase mock data, `replayById` registry가 있다.
- [`src/utils/replayEngine.ts`](../../src/utils/replayEngine.ts): UI와 데이터를 분리하는 pure helper다.
  - progress ↔ date 변환
  - snapshot 사이 연속 interpolation
  - current phase 계산
  - active event 계산
  - snapshot index 계산
  - asset node motion 계산
  - date/percent formatting
  - replay duration 계산

### 3.3 Replay UI

- `src/components/replay/ReplayHeader.tsx`: Newsprint/N6 masthead, replay event tabs, selector 복귀.
- `src/components/replay/EventSelector.tsx`: 4개 historical event 목록과 selected preview.
- `src/components/replay/ReplayExperience.tsx`: replay 화면 composition.
- `src/components/replay/MarketStage.tsx`: stage header, axis/grid, 7개 node, bulletin, story, detail, legend.
- `src/components/replay/AssetNode.tsx`: asset change/volatility/direction을 시각화하는 button node.
- `src/components/replay/ReplayTimeline.tsx`: event marker와 range scrubber.
- `src/components/replay/ReplayControls.tsx`: restart/play/speed controls.
- `src/components/replay/StoryCaption.tsx`: phase question, label, narrative caption.
- `src/components/replay/AssetDetail.tsx`: selected asset 설명, current metric, sparkline, low/high/range.
- `src/components/replay/MarketTimeMachine.tsx`: replay state, `requestAnimationFrame`, play/pause, seek, event visibility, keyboard shortcut을 관리한다.

### 3.4 스타일과 토큰

- [`tokens.css`](../../tokens.css): 새 Time Machine은 Editorial / Newsprint 토큰을 사용한다.
  - display: Newsreader
  - body: IBM Plex Sans
  - mono: IBM Plex Mono
  - accent: vermilion 계열
- `src/index.css`: 기존 Pulse 스타일을 보존한 상태로 Time Machine 스타일을 append했다.
  - N6 masthead
  - selector/replay layout
  - stage/node/story/detail
  - timeline/control/footer
  - responsive breakpoints
  - reduced-motion block
  - shared `AppMenu`
- `.legacy-pulse` scope에는 기존 Cobalt color/font/scale 토큰 alias를 지정해 기존 Pulse가 Newsprint 전환의 영향을 받지 않도록 했다.
- [`index.html`](../../index.html): 새 폰트와 기존 Pulse용 `Inter`, `JetBrains Mono`, `Space Grotesk`를 함께 로드한다. title은 `Market Narrative Pulse · Market Time Machine`이다.

## 4. 현재 데이터 상태 — 중요

### 4.1 현재 값은 실제 시장 데이터가 아니다

현재 COVID 수치와 2008/2022/2023 수치는 모두 visual prototype용 mock data다.

- [`src/data/replay.ts:101`](../../src/data/replay.ts:101)의 `covidSnapshots`에 값을 직접 입력했다.
- `point(change, volatility, value = 100 + change)` helper로 대부분 `100` 기준 상대 변화처럼 표현한다.
- 예: 2020-03-23 snapshot에는 다음 값이 들어 있다.
  - S&P 500: `-34.1`
  - NASDAQ: `-30.1`
  - GOLD: `-4.0`
  - OIL: `-55.0`
  - US Treasury: `+6.3`
  - VIX: `+268`
  - USD: `+3.8`
- `volatility`도 실제 시장에서 계산한 realized volatility가 아니라 node 크기·motion을 위한 presentation parameter다.
- event date와 event copy는 역사적 맥락을 참고해 작성했지만, 현재 구현에서 원천 데이터·공식 문서·일별 종가를 검증하거나 인용하지 않았다.
- `docs/n3.md`의 12장과 40장도 MVP가 `historical mock snapshots` 및 sample data를 사용한다고 명시한다.
- UI footer와 detail footnote에도 `Mock historical snapshots` / `Derived from the mock snapshots`를 표시한다.

### 4.2 실제 데이터 연결 시 남아 있는 결정

7개 자산의 의미를 먼저 고정해야 한다. 특히 아래 두 항목은 현재 표현과 실제 데이터의 단위가 다를 수 있다.

| 자산 | 후보 정의 | 결정 필요 사항 |
| --- | --- | --- |
| S&P 500 | index daily close return | 기준일 대비 수익률인지, 실제 index level인지 |
| NASDAQ | Composite daily close return | NASDAQ Composite와 NASDAQ-100 중 선택 |
| GOLD | spot 또는 futures | spot, COMEX front-month, ETF 중 선택 |
| OIL | WTI spot 또는 front-month futures | 롤오버·계약월 처리 |
| US Treasury | 10Y yield / Treasury bond ETF | yield 변화(bps)와 price return은 방향이 다르므로 반드시 선택 |
| VIX | index level 또는 percent change | 현재 mock은 100 기준 변화율처럼 보임 |
| USD | DXY index return | DXY를 사용할지 다른 달러 지표를 사용할지 |

## 5. 실제 데이터로 바꾸는 권장 후속 작업

실제 historical replay에서는 매번 브라우저가 외부 API를 호출하는 방식보다, 수집 스크립트로 데이터를 한 번 받아 정규화한 뒤 저장하는 방식이 권장된다.

### 5.1 권장 방식 — build-time/static historical dataset

1. 데이터 제공처와 이용 조건을 정한다.
2. `scripts/fetch-historical-data.ts` 또는 같은 역할의 수집 스크립트를 추가한다.
3. 각 provider response를 내부 공통 구조로 normalize한다.
4. 거래일이 아닌 날짜, timezone, 결측치, ticker 변경, contract rollover를 처리한다.
5. 각 replay 기간의 baseline을 정하고 `change`, `value`, `low`, `high`, `range`, `volatility` 계산 규칙을 문서화한다.
6. 생성 결과를 `src/data/replay.real.json` 또는 generated module로 저장한다.
7. `src/data/replay.ts`는 real dataset을 읽고, 데이터가 없을 때만 mock fallback을 사용하도록 바꾼다.
8. `src/utils/replayEngine.ts`와 `src/components/replay/*`는 가능한 한 그대로 유지한다. 엔진은 이미 normalized `MarketSnapshot`을 소비한다.
9. UI에 provider, 기준일, 단위, 마지막 수집일을 표시한다.
10. 수치 샘플을 외부 원천과 대조하고, 데이터 라이선스·출처 링크를 handoff/README에 남긴다.

### 5.2 runtime API 방식의 추가 비용

브라우저에서 매번 웹 API를 호출하려면 API key 노출 방지용 server/proxy, CORS, rate limit, cache, retry, loading/error/empty state가 필요하다. 현재 프로젝트는 Vite SPA이며 backend가 없으므로, 이 방식은 static import보다 범위가 크다.

대략적인 작업량은 다음 정도로 본다.

- 이미 정해진 provider 1개에서 historical 데이터를 수집·변환: 반나절~1일.
- 7개 자산 × 4개 replay와 수치 QA·출처 표시: 1~2일.
- runtime API, key/proxy, cache, 오류 처리, 운영 안정성까지: 2~4일 이상.

이는 provider 접근성·라이선스·API 품질이 확보되어 있다는 전제의 추정이다.

## 6. 현재 커밋 기록

현재 branch는 `main`, HEAD는 `abacce7`이며 마지막 확인 시 working tree는 clean했다.

### 이번 n3 및 메뉴 작업

- `5fcf380 feat: add historical replay data engine`
  - `src/types/market.ts`
  - `src/data/replay.ts`
  - `src/utils/replayEngine.ts`
- `c8da352 feat: build Market Time Machine replay UI`
  - `src/components/replay/*`
  - `src/index.css`
  - `tokens.css`
  - `index.html`
- `d33cf87 feat: add workspace menu and preserve Pulse`
  - `src/App.tsx`
  - `src/components/AppMenu.tsx`
  - `src/legacy/MarketNarrativePulse.tsx`
- `abacce7 docs: record replay menu work`
  - `docs/n3.md`
  - `docs/goal/current.md`
  - 이전 handoff/socratic 기록
  - `.hallmark/log.json`

### 이전 기반 작업

- `a35ef45 feat: add market pulse timeframe snapshots`
- `1d2f5c2 feat: rebuild workspace as a spatial market pulse`
- `6ba1913 docs: record Market Narrative Pulse v2 redesign`
- `da1aaca docs: record MVP plan and continuity checkpoints`
- `2d3d9c3 mod : ENV SHOT`
- `eb02cff mod : ENV SHOT`

## 검증 증거

### 코드 검증

- `npm run typecheck` → 통과.
- `npm run build` → 통과.
  - Vite `7.3.6`
  - `222 modules transformed`
- `python3 /Users/yohan.choi/.codex/skills/project-continuity/scripts/validate_continuity_docs.py /Users/yohan.choi/Documents/projects/marketNarrative` → `Continuity documentation structure is valid.`

### 브라우저 검증

로컬 Vite dev server와 Playwright CLI로 다음 흐름을 확인했다.

- 새로고침 후 기존 Pulse가 기본 화면으로 렌더링.
- `Menu` 열기 및 `Market Time Machine` 선택.
- Time Machine selector에 2020/2008/2022/2023 4개 event가 표시.
- COVID replay 진입.
- Play/Pause로 날짜·phase·asset value가 갱신.
- Mar 23 turning point marker 클릭 시 `INTERVENTION`과 `Fed announces expanded asset purchases` 표시.
- asset node 클릭 시 detail panel 열림, Escape로 닫힘.
- 기존 Pulse 메뉴 항목으로 복귀.
- `document.body.scrollWidth === window.innerWidth` 확인:
  - 320px
  - 375px
  - 414px
  - 768px
- Playwright console: Errors `0`, Warnings `0`.
- 시각 QA artifact가 생성되어 있다.
  - `output/playwright/time-machine-top.png`
  - `output/playwright/time-machine-mobile-fixed.png`
  - `output/playwright/pulse-mobile-preserved.png`

## 미검증 및 차단 요인

- 실제 historical market data 연결은 미완료다. 현재 수치는 투자·분석용으로 사용하면 안 된다.
- 데이터 provider, 라이선스, 자산별 단위 정의가 결정되지 않았다.
- OS-level `prefers-reduced-motion`을 실제 browser context에서 emulation한 검증은 하지 않았다. CSS rule은 구현되어 있다.
- 앱은 URL route가 아니라 local React state로 workspace를 전환한다. 새로고침하면 기존 Pulse로 돌아간다.
- Pulse ↔ Time Machine 전환 시 화면 component가 unmount된다. Time Machine replay progress는 전환 시 보존하지 않고 selector에서 다시 시작한다.
- Compare Mode와 고급 chart는 n3 P2 범위로 제외했다.
- 실시간 API, 인증, DB, 투자 추천 기능은 구현하지 않았다.
- `src/index.css`는 기존 Pulse CSS와 새 Time Machine CSS가 함께 있는 단일 stylesheet다. 후속 스타일 변경 시 `.legacy-pulse`와 `.tm-app` scope를 확인해야 한다.

## 다음 세션 재개 순서

### 반드시 지킬 것

1. [`docs/n3.md`](../n3.md)와 이 handoff를 먼저 읽는다.
2. 기존 `Market Narrative Pulse`의 화면·데이터·컴포넌트를 삭제하지 않는다.
3. 새 버전은 계속 `Menu → Market Time Machine`에서 접근 가능해야 한다.
4. 실제 데이터로 교체하더라도 `MarketSnapshot` 공통 구조를 유지하고 UI에 raw provider response를 직접 흘리지 않는다.
5. mock fallback을 바로 제거하지 않는다. provider 장애·결측 시 replay가 깨지지 않아야 한다.
6. `US Treasury`, `VIX`처럼 단위가 다른 자산은 먼저 의미를 결정하고 UI copy/format을 함께 바꾼다.
7. 데이터 출처·기준일·단위·라이선스를 코드나 문서에 남긴다.

### 권장 실행 순서

1. `git log --oneline -8`, `git status --short`로 기준선을 확인한다.
2. `src/types/market.ts`, `src/data/replay.ts`, `src/utils/replayEngine.ts`를 읽고 normalized contract를 확정한다.
3. provider를 하나씩 정하고 작은 기간의 COVID dataset으로 먼저 수집·검증한다.
4. generated/static data를 연결한 뒤 COVID replay의 baseline, Mar 23 turning point, low/high/range를 검증한다.
5. 2008/2022/2023에 동일 변환 규칙을 적용한다.
6. UI의 `Mock historical snapshots` 문구를 real data 상태에 맞게 바꾸고 source attribution을 추가한다.
7. 기존 Pulse와 Menu 전환을 다시 확인한다.
8. 다음 명령을 실행한다.

```bash
npm run typecheck
npm run build
python3 /Users/yohan.choi/.codex/skills/project-continuity/scripts/validate_continuity_docs.py /Users/yohan.choi/Documents/projects/marketNarrative
```

## 10. 다음 handoff 때 남겨야 할 결과

다음 작업자는 다음 내용을 새 기록에 남긴다.

- 실제 provider와 API/data license.
- 자산별 ticker·단위·기준일·timezone.
- 수집 스크립트 실행 방법과 생성 파일.
- COVID 수치 대조 결과와 허용 오차.
- 결측일·휴장일·futures rollover 처리 방식.
- runtime fetch인지 static generated data인지.
- 기존 Pulse 보존 및 Menu regression 결과.
- `npm run typecheck`, `npm run build`, responsive/browser 결과.
