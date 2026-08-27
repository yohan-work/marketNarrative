# Socratic: Market Narrative Pulse v2

- ID: 2026-08-27-1420-market-narrative-pulse-v2
- 상태: 완료
- 관련 Handoff: [2026-08-27-1420-market-narrative-pulse-v2](../handoff/2026-08-27-1420-market-narrative-pulse-v2.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| n2의 첫 화면에서 가장 먼저 보여야 하는 정보는 무엇인가? | 선택된 detail이 아니라 전체 Narrative landscape와 현재 시장이 움직이는 신호다. | 확인됨 | `docs/n2.md` 요구사항, 초기 화면 snapshot |
| 기존 3열 구조를 유지해야 하는가? | 아니다. canvas가 주인공인 Workbench와 compact floating browser, selection-time drawer가 더 적합하다. | 확정 | `docs/n2.md`, Hallmark Workbench/N3/Ft2 선택 |
| 시간축은 어떤 방식으로 검증 가능한가? | 1D/1W/1M/3M 버튼과 각 snapshot/shift delta mock 값을 상태로 연결한다. | 확인됨 | `src/types/market.ts`, `src/data/timeline.ts`, `TimelineControls.tsx` |
| 선택 흐름은 실제로 이어지는가? | initial overview → narrative 선택 → connected companies → company 선택 → connected narratives/Company view → Overview reset 순서로 이어진다. | 확인됨 | Playwright snapshot/eval와 DOM 상태 측정 |
| 반응형에서 문서가 가로로 넘치지 않는가? | 320/375/414/768px에서 document scroll width가 viewport width와 같다. | 확인됨 | Playwright DOM geometry |

## 판단

- 확인됨:
  - 초기 상태에는 특정 narrative/Inspector가 활성화되지 않고 15개 node, stage axis, Market Shifts와 timeline이 보인다.
  - node 크기는 strength, 테두리 방향과 색상은 momentum/stage, 관계 강조는 selection/hover 상태로 표현된다.
  - overlap을 유발하던 dense lane 배치를 stage 간격·카테고리 레인·2열 cluster와 `minZoom` 조정으로 해소했다.
  - Inspector scrim이 graph node 클릭을 막던 stacking 문제를 workspace/map-node layer로 수정했다.
- 추론:
  - 현재 15개 mock narrative는 고정 좌표가 빠르고 예측 가능하지만, 데이터 수가 증가하면 수동 cluster template보다 collision-aware layout이 적합하다.
- 미확인:
  - Playwright CLI의 screenshot 명령은 font/stability 대기 타임아웃으로 파일을 만들지 못했다. 대신 snapshot, geometry, console과 직접 상호작용 상태를 검증했으며 코드 빌드는 통과했다.

## 다음 계획

1. 실제 금융 API 연결이 필요해지면 `src/data/timeline.ts`와 `src/data/index.ts` 사이에 adapter를 추가하고 snapshot schema를 검증한다.
2. narrative 수가 늘어나면 `src/utils/graphLayout.ts`에 fixture 기반 overlap 검증과 responsive viewport 테스트를 추가한다.
3. 시각 회귀 테스트가 필요하면 현재 CLI screenshot timeout 원인을 해결한 뒤 1440/768/414/320 기준 이미지를 추가한다.

## 중단 또는 방향 전환 조건

- 실제 데이터의 stage/momentum schema가 현재 `NarrativeSnapshot`과 다르면 API adapter와 type contract를 먼저 조정한다.
- 그래프 노드 수가 현재 mock 규모를 크게 초과해 fixed stage coordinates가 읽기 어려워지면 force/collision layout을 도입한다.
