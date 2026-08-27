# Handoff: Market Narrative Pulse v2

- ID: 2026-08-27-1420-market-narrative-pulse-v2
- 상태: 완료
- 기록 시각: 2026-08-27 14:20 KST
- 관련 Socratic: [2026-08-27-1420-market-narrative-pulse-v2](../socratic/2026-08-27-1420-market-narrative-pulse-v2.md)

## 목표와 결과

- 목표: `docs/n2.md`의 개선안을 반영해 기존 3열 탐색 화면을 `Market Narrative Pulse` 중심의 full-width spatial market map으로 전환한다.
- 결과: 전체 Narrative landscape를 첫 화면에 표시하고, stage 축·strength 기반 크기·momentum 강조·progressive disclosure·Inspector drawer·Market Shifts·1D/1W/1M/3M timeline을 mock data로 연결했다.

## 변경 사항

### 기능별 커밋

- `a35ef45 feat: add market pulse timeframe snapshots`
  - `Timeframe`, `NarrativeSnapshot`, timeframe별 narrative history, shift delta 계약과 mock 값을 추가했다.
- `1d2f5c2 feat: rebuild workspace as a spatial market pulse`
  - Workbench 레이아웃, stage-based constellation map, compact floating browser, company expansion, Inspector drawer, Market Shifts와 timeline UI를 구현했다.
- 문서와 continuity 기록은 이 checkpoint를 포함한 별도 문서 커밋으로 남긴다.

## 검증 증거

- `npm run typecheck` → `tsc --noEmit` exit 0.
- `npm run build` → Vite 7.3.6, 208 modules transformed, production assets emitted, exit 0.
- 브라우저 QA:
  - 1440px에서 15개 narrative node의 overlap 0건, 1M snapshot 전환, narrative 선택 시 4개 company node/Inspector 노출, company 선택 시 Company view/연결 narrative 4개, Overview reset을 확인했다.
  - 320/375/414/768px에서 `bodyWidth === scrollWidth`, graph stage/timeline/6개 shift가 유지되는 것을 확인했다.
  - 브라우저 console warning 0건을 확인했다.
- 스크린샷 CLI는 font/stability 대기 타임아웃으로 파일 캡처가 되지 않아, snapshot·DOM geometry·console evidence로 검증했다.

## 현재 구조와 주의점

- 지도 좌표는 `src/utils/graphLayout.ts`의 고정 stage/category 좌표와 클러스터 오프셋을 사용한다. 데이터 규모가 크게 늘면 overlap-aware layout 또는 force layout 재검토가 필요하다.
- timeline은 `src/data/timeline.ts`의 mock snapshot이며, API 연결 시 이 모듈을 adapter 경계로 유지한다.
- 실제 금융 데이터, 로그인, DB, 인증과 투자 추천은 `docs/n2.md` 범위에 포함하지 않았다.

## 다음 세션 재개 순서

1. `git status --short --branch`와 `git log --oneline --decorate -5`로 문서 커밋까지 clean 상태를 확인한다.
2. UI 확인이 필요하면 `npm run dev -- --host 127.0.0.1 --port 4173`으로 실행한다.
3. API 또는 대형 graph fixture를 추가할 때 `src/types/market.ts`와 `src/data/timeline.ts`를 먼저 읽고, 기존 mock 계약을 깨지 않는 adapter/layout 테스트를 추가한다.
