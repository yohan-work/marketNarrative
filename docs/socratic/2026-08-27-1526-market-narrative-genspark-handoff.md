# Socratic: Market Narrative 전체 작업 통합 기록 및 Genspark 전달본

- ID: 2026-08-27-1526-market-narrative-genspark-handoff
- 상태: 부분 완료
- 관련 Handoff: [2026-08-27-1526-market-narrative-genspark-handoff](../handoff/2026-08-27-1526-market-narrative-genspark-handoff.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| 현재 제품의 기준 화면은 무엇인가? | 기존 `Market Narrative Pulse`이며 `src/App.tsx`에서 `activeView` 기본값이 `pulse`다. | 확인됨 | `src/App.tsx:6-7` |
| 새 Time Machine은 어디서 접근하는가? | 공통 `AppMenu`의 `Market Time Machine` 항목으로 접근한다. | 확인됨 | `src/components/AppMenu.tsx`, Playwright snapshot |
| 기존 자료가 삭제되었는가? | 기존 `src/data`·production components는 남아 있고, 기존 App 구현은 `src/legacy/MarketNarrativePulse.tsx`로 보존되었다. | 확인됨 | `src/legacy/MarketNarrativePulse.tsx`, `git log`, `git status` |
| n3 replay MVP의 데이터는 실제 값인가? | 아니다. `src/data/replay.ts`의 직접 입력 mock snapshot이다. | 확인됨 | `src/data/replay.ts:101`, `docs/n3.md:414-454` |
| 현재 구현에서 가장 큰 다음 작업은 무엇인가? | provider·라이선스·자산 단위를 결정하고 실제 historical dataset을 static 또는 runtime 방식으로 연결하는 것. | 확인됨 | 통합 handoff 4~5장, 현재 코드 구조 |
| 현재 코드가 검증되었는가? | typecheck/build, browser interaction, responsive width, console, continuity validator가 통과했다. | 확인됨 | 명령 결과 및 Playwright 결과 |

## 판단

- 확인됨: 현재 코드는 n3의 mock replay MVP와 기존 Pulse 보존 요구를 충족한다.
- 확인됨: animation/UI보다 실제 데이터 연결의 핵심 위험은 데이터 의미·단위·출처·라이선스다.
- 추론: Genspark의 첫 작업은 runtime API보다 static/build-time historical import가 적합하다. 현재는 backend가 없는 Vite SPA이고, replay engine이 이미 normalized snapshot을 소비하기 때문이다.
- 미확인: 실제 provider를 무엇으로 쓸지, `US Treasury`와 `VIX`를 어떤 단위로 표현할지, 실제 데이터 라이선스 조건.

## 다음 계획

1. 이 통합 handoff와 `docs/n3.md`를 읽고 기존 보존 경계를 확인한다 — 근거: 사용자 요청 — 확인 방법: `git status --short`, `src/App.tsx`, `src/legacy/MarketNarrativePulse.tsx` 확인.
2. 자산별 provider·ticker·단위·기준일을 결정한다 — 근거: 현재 mock contract와 실제 금융값의 의미 차이 — 확인 방법: data contract 문서와 소규모 COVID 샘플 대조.
3. static data import pipeline을 구현한다 — 근거: Vite SPA, API key/CORS/rate-limit 회피 — 확인 방법: generated dataset과 `src/data/replay.ts` 연결 후 typecheck/build.
4. COVID를 먼저 실제 데이터로 검증하고 다른 3개 replay에 확장한다 — 근거: n3의 핵심 demo는 COVID — 확인 방법: baseline, Mar 23 turning point, low/high/range, browser replay.
5. source attribution과 fallback/error 상태를 추가한다 — 근거: 실제 데이터 신뢰성과 운영 안정성 — 확인 방법: provider metadata, 결측/실패 fixture, Pulse/Menu regression.

## 중단 또는 방향 전환 조건

- provider가 historical data 또는 상업적 사용을 허용하지 않으면 다른 provider로 재검토한다.
- 자산 단위가 현재 `change/value/volatility` contract와 맞지 않으면 먼저 타입과 표시 의미를 재설계한다.
- 실제 runtime API가 필요해지면 backend/proxy/cache 범위를 별도 작업으로 분리한다.
- 기존 Pulse가 메뉴 전환 후 사라지거나 mock fallback 없이 replay가 깨지면 data 연결 작업을 중단하고 보존·회귀부터 복구한다.
