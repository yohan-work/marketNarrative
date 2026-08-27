# Socratic: Market Narrative README documentation checkpoint

- ID: 2026-08-27-1641-market-narrative-readme
- 상태: 완료
- 관련 Handoff: [2026-08-27-1641-market-narrative-readme](../handoff/2026-08-27-1641-market-narrative-readme.md)

## 질문과 확인된 사실

| 질문 | 답 | 상태 | 근거 |
| --- | --- | --- | --- |
| README는 무엇을 설명해야 하는가? | 프로젝트 목적, 실행 방법, 기능, 구조, 데이터 한계, 검증과 다음 작업을 설명해야 한다. | 확인됨 | GitHub README 가이드 및 현재 저장소 구조 |
| 실행 명령은 무엇인가? | `dev`, `typecheck`, `build`, `preview` 네 가지 npm script가 `package.json`에 정의되어 있다. | 확인됨 | `package.json` |
| 두 화면은 어떻게 나뉘는가? | `App.tsx`가 기존 Pulse와 Time Machine을 `activeView`로 전환하고, `AppMenu`가 진입점을 제공한다. | 확인됨 | `src/App.tsx`, `src/components/AppMenu.tsx` |
| 기존 자료를 README 변경으로 잃었는가? | 아니다. 기존 이미지 markup을 Preview 섹션에 유지했고, 소스·데이터는 변경하지 않았다. | 확인됨 | `README.md`, `git diff`, 기존 구조 |
| 현재 replay 수치는 실제 데이터인가? | 아니다. `src/data/replay.ts`의 mock snapshots이며 외부 API는 연결되어 있지 않다. | 확인됨 | `src/data/replay.ts`, `docs/n3.md` |
| README 변경 후 코드 검증은 통과했는가? | `git diff --check`, `npm run typecheck`, `npm run build`가 모두 통과했다. | 확인됨 | 실행 결과 |

## 판단

- 확인됨: README는 현재 구현 범위와 미구현 범위를 함께 설명해야 Genspark가 mock 데이터와 실제 데이터 작업을 혼동하지 않는다.
- 확인됨: 기존 Pulse 보존과 메뉴 기반 Time Machine 진입은 README의 주요 제품 구조로 드러내야 한다.
- 추론: Vite 프로젝트에서는 저장소별 실제 script를 그대로 문서화하고, 배포 플랫폼이나 Node 세부 버전은 확인되지 않은 상태에서 임의로 단정하지 않는 것이 안전하다.
- 미확인: 저장소의 최종 remote clone URL, 배포 주소, 라이선스 정책은 현재 README에 placeholder/확인 필요 상태로 남겼다.

## 다음 계획

1. Genspark 작업자는 README와 2026-08-27 통합 handoff를 기준선으로 삼는다.
2. 실제 데이터 작업 전에 자산별 정의와 provider·라이선스를 결정한다.
3. 현재 normalized replay model을 유지하는 static/build-time import 계층을 구현한다.
4. 데이터 교체 후 README의 Data and limitations, Roadmap, Validation을 실제 상태에 맞게 갱신한다.

## 중단 또는 방향 전환 조건

- README의 설명과 실제 코드 흐름이 달라지면 구현보다 문서와 구조를 먼저 동기화한다.
- 실제 provider의 이용 권한이나 historical coverage가 부족하면 데이터를 저장·배포하기 전에 provider를 재선정한다.
- 실제 데이터의 단위가 `change/value/volatility` contract와 맞지 않으면 UI에 값을 주입하지 말고 contract와 표시 의미를 먼저 재설계한다.
