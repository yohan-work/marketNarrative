# 현재 목표

- 상태: 완료
- 마지막 갱신: 2026-08-27 15:12 KST
- 현재 작업 단위: Market Time Machine 메뉴 분리 및 기존 Pulse 보존 (`docs/n3.md`)

## 목표와 성공 기준

- 목표: `docs/n3.md`의 새 `MARKET TIME MACHINE`을 별도 메뉴 항목으로 제공하면서 기존 `Market Narrative Pulse` 화면과 자료를 유지한다.
- 성공 기준: 기존 Pulse가 기본 화면으로 열리고, 공통 Menu에서 Time Machine으로 전환되며, 2020 COVID Crash의 이벤트 선택 → Replay → Play/Pause → 자산 모션 → event marker/story → Mar 23 turning point 흐름과 2008/2022/2023 샘플 이벤트가 동작한다. 반응형·빌드 검증도 통과한다.

## 범위와 확정된 결정

- 포함: 새 replay data contract, 4개 historical event, snapshot interpolation, Market Stage asset nodes, phase/story/event marker, timeline scrubbing, playback speed, asset detail, keyboard controls, responsive layout, 공통 workspace menu, 기존 Pulse legacy wrapper.
- 제외: 실시간 금융 API, 인증/DB, 실제 투자 추천, Compare Mode와 고급 차트(P2).
- 결정: 기존 Vite + React + TypeScript를 유지하고 새 `replay` 모듈을 추가한다. 기존 React Flow/data/components는 삭제하지 않고 `src/legacy/MarketNarrativePulse.tsx`에서 계속 사용한다. `AppMenu`의 기본 선택은 기존 Pulse이며 Time Machine은 메뉴로 진입한다. 새 화면은 Editorial/Newsprint 톤, Narrative Workflow 구조, Newsreader + IBM Plex Sans + IBM Plex Mono 조합을 사용한다.

## 현재 상태

- 완료: `docs/n3.md` 전체 1,516줄과 기존 n1/n2 구현·continuity 기록을 확인했다. `src/components/replay/`, `src/data/replay.ts`, `src/utils/replayEngine.ts`에 새 경험을 구현했고 `AppMenu`와 legacy Pulse 라우팅을 연결했다. 기존 데이터·컴포넌트는 삭제하지 않았다.
- 진행 중: 없음.
- 차단 요인 또는 미검증: OS의 `prefers-reduced-motion` 환경을 실제로 에뮬레이션한 브라우저 검증은 미실행. CSS reduced-motion 규칙은 구현되어 있다.

## 마지막 체크포인트

- Handoff: [2026-08-27-1512-market-time-machine-menu](../handoff/2026-08-27-1512-market-time-machine-menu.md)
- Socratic: [2026-08-27-1512-market-time-machine-menu](../socratic/2026-08-27-1512-market-time-machine-menu.md)

## 재개 지점

1. 추가 작업이 없으면 현재 상태를 기준선으로 사용한다. 후속 변경 시 `src/App.tsx`의 `AppMenu` 라우팅과 `src/legacy/MarketNarrativePulse.tsx` 보존 경계를 먼저 확인한다.
2. 새 replay 이벤트를 추가할 때는 `src/data/replay.ts`의 snapshot·event·phase 계약과 `src/utils/replayEngine.ts` 보간 규칙을 함께 갱신한다.
3. 변경 후 `npm run typecheck`, `npm run build`, 그리고 320/375/414/768px 브라우저 overflow 확인을 다시 실행한다.
