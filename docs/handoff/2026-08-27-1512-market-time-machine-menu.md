# Handoff: Market Time Machine 메뉴 분리 및 기존 Pulse 보존

- ID: 2026-08-27-1512-market-time-machine-menu
- 상태: 완료
- 기록 시각: 2026-08-27 15:12 KST
- 관련 Socratic: [2026-08-27-1512-market-time-machine-menu](../socratic/2026-08-27-1512-market-time-machine-menu.md)

## 목표와 결과

- 목표: `docs/n3.md`에 정의된 `MARKET TIME MACHINE`을 새 버전으로 구현하고, 기존 화면과 자료를 지우지 않은 채 메뉴로 제공한다.
- 결과: 기존 `Market Narrative Pulse`는 기본 진입점으로 유지했고, `Menu → Market Time Machine`으로 새 selector/replay 경험에 진입하도록 연결했다. COVID replay 및 2008/2022/2023 샘플 이벤트, stage, timeline, controls, asset detail을 유지했다.

## 변경 사항

- `src/App.tsx`: 기존 단일 화면을 `AppMenu` 기반의 두 workspace 라우터로 변경. 기본값은 `pulse`.
- `src/legacy/MarketNarrativePulse.tsx`: 기존 `App` 구현을 보존한 화면 wrapper. 기존 `src/data`와 `src/components`를 그대로 사용한다.
- `src/components/AppMenu.tsx`: 두 버전 전환용 접근 가능한 메뉴 추가.
- `src/components/replay/MarketTimeMachine.tsx`: 기존 새 replay 상태 관리 구현을 별도 화면으로 이동.
- `src/components/replay/*`, `src/data/replay.ts`, `src/utils/replayEngine.ts`, `src/types/market.ts`: n3의 replay 계약·데이터·stage/timeline/detail UI를 추가.
- `tokens.css`, `src/index.css`: Newsprint 새 화면 토큰과 반응형 스타일을 추가하고, `.legacy-pulse`에 기존 Cobalt 토큰을 scope하여 기존 화면 스타일을 보존.
- `index.html`: 두 workspace를 반영한 title과 새 폰트 설정.
- `.hallmark/log.json`: 새 `Narrative Workflow` / `Newsprint` output 기록을 기존 기록 앞에 추가.
- `docs/goal/current.md`: 현재 목표와 완료 상태를 갱신.

## 검증 증거

- `npm run typecheck` → 통과.
- `npm run build` → Vite build 통과, 222 modules transformed.
- Playwright 브라우저 → 기본 Pulse 렌더링, Menu 열기, Time Machine 전환, 4개 이벤트 selector 확인.
- Playwright 브라우저 → COVID replay의 Play/Pause, 날짜·자산 값 갱신, asset detail 열기/닫기, Mar 23 turning point marker seek 확인.
- Playwright 브라우저 → `bodyWidth === viewportWidth` 확인: 320, 375, 414, 768px.
- Playwright console → Errors 0, Warnings 0.

## 미검증 및 차단 요인

- 실제 OS `prefers-reduced-motion` 설정을 브라우저 context에 에뮬레이션한 검증은 아직 실행하지 않았다. 관련 CSS 규칙은 `src/index.css`에 있다.
- 서버는 로컬 개발 확인용으로 실행했으며 배포·실시간 데이터 연결은 범위에 없다.

## 다음 세션 재개 순서

1. `src/App.tsx`, `src/components/AppMenu.tsx`, `src/legacy/MarketNarrativePulse.tsx`를 읽어 메뉴 경계와 기존 화면 보존을 확인한다.
2. replay 변경 시 `src/data/replay.ts`와 `src/utils/replayEngine.ts`의 날짜·보간 계약을 함께 수정한다.
3. `npm run typecheck && npm run build`를 실행하고, 필요하면 Playwright로 메뉴 전환과 320/375/414/768px overflow를 재확인한다.
