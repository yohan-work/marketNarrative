# 현재 목표

- 상태: 부분 완료
- 마지막 갱신: 2026-08-27 15:26 KST
- 현재 작업 단위: Market Narrative 전체 작업 Genspark handoff (`docs/n1.md`, `docs/n2.md`, `docs/n3.md`)

## 목표와 성공 기준

- 목표: n1/n2의 기존 Market Narrative Pulse와 n3의 Market Time Machine 작업을 하나의 기준선으로 정리해 Genspark가 실제 historical data 작업을 이어갈 수 있도록 한다.
- 성공 기준: 기존 Pulse 보존·메뉴 전환·n3 mock replay MVP·검증 결과·실제 데이터 연결의 결정사항과 재개 순서가 하나의 handoff에 정리되어 있다.

## 범위와 확정된 결정

- 포함: n1 초기 Explorer, n2 Pulse 개편, n3 replay MVP, 공통 workspace menu, legacy Pulse wrapper, 커밋·검증·실제 데이터 전환 handoff.
- 제외: 아직 구현하지 않은 실제 금융 API/데이터 provider 연결, 인증/DB, 실제 투자 추천, Compare Mode와 고급 차트(P2).
- 결정: 기존 Vite + React + TypeScript를 유지한다. 기존 React Flow/data/components는 삭제하지 않는다. `AppMenu`의 기본 선택은 기존 Pulse이며 Time Machine은 메뉴로 진입한다. 새 화면은 Editorial/Newsprint 톤, Narrative Workflow 구조, Newsreader + IBM Plex Sans + IBM Plex Mono 조합이다. 실제 데이터는 static/build-time import를 우선 검토한다.

## 현재 상태

- 완료: n1/n2/n3 문서와 구현, 4개 기능 커밋, Menu 라우팅, 기존 Pulse 보존, typecheck/build/browser/responsive/console 검증을 통합 기록했다.
- 진행 중: 실제 historical market data provider·단위·라이선스 결정과 static import pipeline.
- 차단 요인 또는 미검증: provider와 자산 단위가 아직 미정이며, OS의 `prefers-reduced-motion` 환경을 실제로 에뮬레이션한 브라우저 검증은 미실행.

## 마지막 체크포인트

- Handoff: [2026-08-27-1526-market-narrative-genspark-handoff](../handoff/2026-08-27-1526-market-narrative-genspark-handoff.md)
- Socratic: [2026-08-27-1526-market-narrative-genspark-handoff](../socratic/2026-08-27-1526-market-narrative-genspark-handoff.md)

## 재개 지점

1. 통합 handoff [`2026-08-27-1526-market-narrative-genspark-handoff`](../handoff/2026-08-27-1526-market-narrative-genspark-handoff.md)와 `docs/n3.md`를 읽는다.
2. `US Treasury`, `VIX`를 포함한 7개 자산의 실제 provider·ticker·단위·기준일·timezone·라이선스를 결정한다.
3. static/build-time historical data import를 구현하고 COVID 기간부터 실제 데이터 대조를 진행한다.
4. 변경 후 `npm run typecheck`, `npm run build`, continuity validator, 기존 Pulse/Menu regression, 320/375/414/768px overflow를 다시 실행한다.
