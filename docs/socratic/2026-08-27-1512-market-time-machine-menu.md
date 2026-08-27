# Socratic: Market Time Machine 메뉴 분리 및 기존 Pulse 보존

- ID: 2026-08-27-1512-market-time-machine-menu
- 상태: 완료
- 관련 Handoff: [2026-08-27-1512-market-time-machine-menu](../handoff/2026-08-27-1512-market-time-machine-menu.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| 새 버전은 기존 화면을 대체해야 하는가? | 사용자가 기존 자료를 지우지 말고 새 버전을 메뉴에 넣어 달라고 요청했다. | 확인됨 | 사용자 요청, `src/App.tsx`, `src/components/AppMenu.tsx` |
| 기존 화면과 데이터는 보존되었는가? | 기존 data/component 디렉터리는 삭제되지 않았고, 기존 App 로직은 `MarketNarrativePulse`로 보존되어 기본 화면에서 렌더링된다. | 확인됨 | `src/legacy/MarketNarrativePulse.tsx`, `src/data/`, `src/components/`, `git status --short` |
| n3 핵심 흐름은 동작하는가? | selector에서 4개 이벤트를 보고 COVID replay에 진입할 수 있으며 Play/Pause, event marker seek, asset detail이 브라우저에서 확인되었다. | 확인됨 | `src/components/replay/MarketTimeMachine.tsx`, `src/components/replay/ReplayTimeline.tsx`, Playwright snapshots |
| 반응형에서 가로 넘침이 없는가? | 320/375/414/768px에서 `document.body.scrollWidth`가 viewport width와 같았다. | 확인됨 | Playwright `eval` 결과 |
| 타입·프로덕션 빌드는 통과하는가? | 두 명령 모두 통과했다. | 확인됨 | `npm run typecheck`, `npm run build` |

## 판단

- 확인됨: 새 화면을 별도 `MarketTimeMachine`으로 분리하면 기존 자료를 변경 범위 안에 남겨두면서 메뉴 전환을 제공할 수 있다.
- 확인됨: `.legacy-pulse` scope token을 추가해 새 Newsprint 토큰을 사용하면서 기존 Pulse의 Cobalt 화면도 유지된다.
- 추론: 사용자가 “메뉴 하나”라고 표현한 의도에 맞춰 별도 URL/라우트 대신 고정 공통 메뉴를 선택했다. 현재 앱은 Vite SPA이며 추가 라우터 의존성이 필요하지 않다.
- 미확인: OS-level `prefers-reduced-motion` 설정을 실제 브라우저에서 재현한 결과.

## 다음 계획

1. 추가 replay 이벤트 또는 데이터는 `src/data/replay.ts`의 공통 계약으로 추가한다 — 근거/의존성: `HistoricalReplay`와 `MarketSnapshot` 타입 — 확인 방법: `npm run typecheck` 및 selector/replay Playwright 확인.
2. 메뉴나 기존 Pulse를 변경할 때는 `src/App.tsx` 기본 view와 `.legacy-pulse` scope를 보존한다 — 근거/의존성: 사용자 보존 요구 — 확인 방법: reload 후 Pulse 렌더링 및 Menu 전환 확인.
3. motion 접근성을 마무리 검증할 때는 `prefers-reduced-motion`을 에뮬레이션한다 — 근거/의존성: `src/index.css` reduced-motion block — 확인 방법: 브라우저 context media emulation 또는 실제 OS 설정.

## 중단 또는 방향 전환 조건

- 기존 Pulse가 메뉴 전환 후 렌더링되지 않거나 기존 `src/data`/`src/components` 삭제가 요구되면, 보존 경계를 먼저 재검토한다.
- 실제 금융 데이터·인증·DB·고급 비교 차트가 요구되면 현재 mock replay MVP 범위를 넘어서는 별도 설계와 데이터 계약을 합의한다.
