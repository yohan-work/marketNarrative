# Handoff: Market Narrative README documentation checkpoint

- ID: 2026-08-27-1641-market-narrative-readme
- 상태: 완료
- 기록 시각: 2026-08-27 16:41 KST
- 관련 Socratic: [2026-08-27-1641-market-narrative-readme](../socratic/2026-08-27-1641-market-narrative-readme.md)
- 선행 통합 기록: [2026-08-27-1526-market-narrative-genspark-handoff](2026-08-27-1526-market-narrative-genspark-handoff.md)

## 목표와 결과

다음 작업자와 Genspark가 저장소를 빠르게 이해할 수 있도록 기존 README를 프로젝트 목적, 실행 방법, 기능, 구조, 데이터 한계, 검증 방법, 로드맵 중심의 문서로 정리했다.

## 변경 사항

- [`README.md`](../../README.md)를 스크린샷 한 줄짜리 문서에서 프로젝트 안내 문서로 확장했다.
- 기존 README에 있던 환경 캡처 이미지와 원본 GitHub asset URL을 `Preview` 섹션에 그대로 보존했다.
- `Market Narrative Pulse`와 `Market Time Machine`의 역할, 메뉴 전환 흐름, 주요 기능을 분리해 설명했다.
- `npm run dev`, `npm run typecheck`, `npm run build`, `npm run preview`를 실제 `package.json` scripts와 맞춰 문서화했다.
- `Space`, `ArrowLeft`, `ArrowRight`, `Escape` 키 조작과 Time Machine 사용 순서를 기록했다.
- `src/data/replay.ts`의 mock snapshot, 실제 금융 데이터 미연결 상태, `change`·`volatility`의 표시 의미를 명시했다.
- 실제 데이터 연결 시 필요한 provider·단위·기준일·timezone·라이선스 결정을 README에 남겼다.
- `docs/n1.md`, `docs/n2.md`, `docs/n3.md`, 전체 Genspark handoff, 현재 목표 문서로 연결되는 문서 인덱스를 추가했다.
- README 구성 참고 자료로 GitHub README 가이드와 Vite Getting Started 문서를 링크했다.

## 검증 증거

- 변경 범위: 이번 README 단위에서 애플리케이션 코드와 기존 자료는 변경하지 않았다.
- `git diff --check`: 통과.
- `npm run typecheck`: 통과.
- `npm run build`: 통과. Vite 7.3.6에서 222 modules transformed.
- 로컬 링크 대상인 핵심 소스·요구사항·handoff·goal 파일의 존재를 확인했다.

## 현재 작업 트리 주의사항

README 변경과 함께 선행 작업에서 생성된 `docs/goal/current.md`, 통합 handoff, 통합 Socratic 문서도 아직 작업 트리에 있다. 이 checkpoint에서는 커밋하지 않았다. 기존 4개 기능 커밋과 사용자 작업물을 보존한 채, 다음 커밋 범위를 결정한다.

## 다음 세션 재개 순서

1. [`README.md`](../../README.md), 선행 통합 handoff, [`docs/n3.md`](../n3.md)를 읽는다.
2. `US Treasury`, `VIX`를 포함한 7개 자산의 실제 provider·ticker·단위·기준일·timezone·라이선스를 확정한다.
3. `HistoricalReplay` contract에 맞는 static/build-time historical data import를 구현한다.
4. COVID Crash를 먼저 실제 데이터와 대조하고, 이후 2008·2022·2023 replay로 확장한다.
5. 실제 데이터 연결 후 source attribution, 결측값/fallback, 정확도와 단위 테스트를 추가한다.
