# Market Narrative

> 시장의 움직임을 관계와 시간의 흐름으로 탐색하는 인터랙티브 리서치 워크스페이스.

`Market Narrative`는 시장 데이터를 단순한 대시보드나 차트 목록으로 보여주는 대신, **무슨 일이 일어났고 시장이 어떻게 반응했는지**를 탐색하도록 만든 React 프로토타입입니다.

현재 애플리케이션은 기존의 `Market Narrative Pulse` 화면과 새로 추가된 `Market Time Machine` 화면을 공통 메뉴에서 전환하는 구조입니다. 기존 자료와 화면은 `src/legacy/MarketNarrativePulse.tsx` 및 기존 데이터 모듈에 보존되어 있습니다.

## Overview

| 화면 | 목적 | 현재 상태 |
| --- | --- | --- |
| **Market Narrative Pulse** | 기업·내러티브·시장 변화를 공간형 그래프로 탐색 | 기존 화면 보존 및 기본 진입 화면 |
| **Market Time Machine** | 주요 시장 이벤트를 시간축 위에서 다시 재생 | `docs/n3.md` 기반 MVP 구현 |

Time Machine의 핵심 경험은 다음과 같습니다.

> **Replay the moments that changed the market.**

이 프로젝트는 투자 판단, 매매, 포트폴리오 관리 서비스가 아닙니다. 현재 역사적 리플레이의 수치는 UX 검증을 위해 작성한 **mock snapshot**이며, 실시간 또는 검증된 금융 데이터 피드가 연결되어 있지 않습니다.

## Preview

기존 README에 있던 환경 캡처를 보존합니다.

<img width="1905" height="921" alt="스크린샷 2026-08-27 오후 2 22 13" src="https://github.com/user-attachments/assets/877f102b-1656-4ade-9c56-684b8237e4ec" />

## Features

### Market Narrative Pulse

- 기업, 내러티브, 시장 변화를 연결한 React Flow 기반 관계 그래프
- 선택한 노드의 상세 정보와 연결 관계 확인
- 내러티브 탐색, 검색, timeframe 전환, 변화 패널
- 기존 Cobalt 스타일 화면과 데이터를 유지한 상태에서 신규 화면과 병행

### Market Time Machine

- `2008 Financial Crisis`, `2020 COVID Crash`, `2022 Rate Shock`, `2023 AI Boom` 4개 리플레이 시나리오
- S&P 500, Nasdaq, VIX, Gold, Oil, Treasury, USD 등 7개 자산 노드
- 날짜·시장 국면·주요 사건이 함께 변하는 재생 경험
- Play/Pause, Replay, 재생 속도, timeline scrubber, snapshot 단위 이동
- 사건 마커와 스토리 캡션을 통한 turning point 강조
- 자산 노드 클릭 시 현재 변화율, 최저·최고 구간, sparkline을 보여주는 상세 패널
- 데스크톱과 모바일 레이아웃, 키보드 조작, reduced-motion 대응 CSS

## Quick start

### Requirements

- Node.js
- npm

### Install and run

```bash
git clone <repository-url>
cd marketNarrative
npm install
npm run dev
```

실행 후 터미널에 표시되는 Vite 로컬 URL을 브라우저에서 엽니다.

### Production build preview

```bash
npm run typecheck
npm run build
npm run preview
```

## Usage

1. 앱을 실행하면 기본 화면인 **Market Narrative Pulse**가 열립니다.
2. 상단 메뉴를 열고 **Time Machine**을 선택합니다.
3. 이벤트 선택 화면에서 재생할 시장 이벤트를 고릅니다.
4. 리플레이 화면에서 Play/Pause, 속도 버튼, timeline을 사용해 시장의 흐름을 확인합니다.
5. 자산 노드를 클릭하면 해당 자산의 상세 패널이 열립니다.
6. 메뉴에서 다시 **Pulse**를 선택하면 기존 탐색 화면으로 돌아갑니다.

### Keyboard controls

| 키 | 동작 |
| --- | --- |
| `Space` | 리플레이 재생 / 일시정지 |
| `←` | 이전 snapshot으로 이동 |
| `→` | 다음 snapshot으로 이동 |
| `Esc` | 열려 있는 자산 상세 패널 닫기 |

입력창이나 버튼처럼 상호작용 중인 요소에 포커스가 있을 때는 전역 키보드 단축키가 동작하지 않도록 처리되어 있습니다.

## Data and limitations

현재 리플레이 데이터는 외부 API에서 가져오지 않습니다.

- 이벤트·자산·snapshot 정의: [`src/data/replay.ts`](src/data/replay.ts)
- 리플레이 타입: [`src/types/market.ts`](src/types/market.ts)
- 보간, 날짜 계산, phase/event 판정, 표시 포맷: [`src/utils/replayEngine.ts`](src/utils/replayEngine.ts)
- COVID 시나리오를 포함한 현재 값은 시각적 흐름을 표현하기 위한 mock 데이터입니다.
- snapshot의 `change`는 기준값 대비 표시용 변화율이고, `volatility`는 노드 모션을 위한 프레젠테이션 파라미터입니다.
- 따라서 현재 화면의 수치를 실제 당시 시장 통계나 투자 데이터로 해석하면 안 됩니다.

실제 데이터를 연결할 때는 다음을 먼저 확정해야 합니다.

1. 지수·자산별 공식 데이터 제공처와 사용 권한
2. 종가, 수익률, 변동성, 환율 등 각 필드의 정의와 단위
3. 거래일 기준의 날짜 정렬 및 timezone 정책
4. API를 브라우저에서 직접 호출할지, 서버/빌드 단계에서 정규화된 JSON을 생성할지
5. 누락값, 수정 데이터, rate limit, attribution 표시 정책

권장 연결 지점은 현재 `HistoricalReplay` 타입과 `src/data/replay.ts`의 registry 구조입니다. 데이터 공급자를 교체해도 `replayEngine`과 UI가 동일한 정규화 모델을 받을 수 있도록 adapter 또는 build-time import 계층을 두는 방식이 적합합니다.

## Architecture

```text
App
├── AppMenu
├── MarketNarrativePulse
│   └── legacy/MarketNarrativePulse.tsx
└── MarketTimeMachine
    ├── replay data
    ├── replayEngine
    ├── EventSelector
    ├── ReplayExperience
    │   ├── MarketStage
    │   ├── StoryCaption
    │   ├── ReplayTimeline
    │   └── ReplayControls
    └── AssetDetail
```

두 화면은 [`src/App.tsx`](src/App.tsx)의 `activeView`로 라우팅됩니다. 공통 메뉴는 [`src/components/AppMenu.tsx`](src/components/AppMenu.tsx)에 있으며, 기존 Pulse 화면은 legacy wrapper 안에서 독립적으로 유지됩니다.

## Project structure

```text
.
├── docs/
│   ├── n1.md                         # 초기 MVP 요구사항
│   ├── n2.md                         # Market Narrative Pulse v2 요구사항
│   ├── n3.md                         # Market Time Machine 요구사항
│   ├── handoff/                      # 작업 인수인계 기록
│   └── socratic/                     # 판단·질문·검증 기록
├── src/
│   ├── components/
│   │   ├── replay/                   # Time Machine UI
│   │   ├── graph/                    # Pulse 그래프
│   │   ├── inspector/                # 선택 노드 상세
│   │   └── ...
│   ├── data/                         # Pulse 및 replay mock data
│   ├── legacy/                       # 기존 Pulse 화면 보존 영역
│   ├── types/market.ts               # 공통 도메인 타입
│   ├── utils/replayEngine.ts         # replay 계산 로직
│   ├── App.tsx
│   └── main.tsx
├── tokens.css                        # 디자인 토큰
├── index.html
└── package.json
```

## Development scripts

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | Vite 개발 서버 실행 |
| `npm run typecheck` | TypeScript 타입 검사만 실행 |
| `npm run build` | TypeScript 프로젝트 빌드 후 Vite production bundle 생성 |
| `npm run preview` | production bundle 로컬 미리보기 |

## Documentation

- [`docs/n1.md`](docs/n1.md) — 초기 Market Narrative Explorer MVP
- [`docs/n2.md`](docs/n2.md) — Market Narrative Pulse v2 공간형 화면
- [`docs/n3.md`](docs/n3.md) — Market Time Machine 상세 요구사항
- [`docs/handoff/2026-08-27-1526-market-narrative-genspark-handoff.md`](docs/handoff/2026-08-27-1526-market-narrative-genspark-handoff.md) — 현재까지의 전체 작업 인수인계
- [`docs/goal/current.md`](docs/goal/current.md) — 현재 목표와 재개 지점

다음 작업자는 구현 전에 `docs/n3.md`와 전체 인수인계 문서를 먼저 읽고, 기존 Pulse 자료를 삭제하거나 덮어쓰지 않는 것을 기본 전제로 합니다.

## Validation

변경 후 최소한 다음 검사를 실행합니다.

```bash
npm run typecheck
npm run build
```

UI를 수정한 경우에는 추가로 다음 흐름을 확인합니다.

- 메뉴에서 Pulse ↔ Time Machine 전환
- 4개 이벤트 선택 및 리플레이 시작
- Play/Pause, speed, timeline seek, snapshot step
- turning point marker와 story caption 표시
- 자산 상세 패널 열기·닫기
- 320px, 375px, 414px, 768px 폭에서 가로 스크롤 여부
- 브라우저 콘솔 오류·경고 여부

## Roadmap

- [x] 기존 Pulse 화면 보존
- [x] 공통 메뉴와 Time Machine 진입점 추가
- [x] 4개 역사 이벤트와 7개 자산을 사용하는 replay MVP
- [x] 재생 엔진, timeline, turning point, 자산 상세 패널
- [ ] 출처가 확인된 실제 역사 데이터 정규화 및 교체
- [ ] 데이터 업데이트 파이프라인과 provenance/attribution 표시
- [ ] 실제 데이터 연결 이후의 정확도·누락값·단위 테스트
- [ ] 필요 시 추가 이벤트와 richer narrative layer 확장

## Contributing

새 기능을 추가할 때는 다음 경계를 유지합니다.

1. 기존 Pulse 화면과 원본 데이터를 먼저 보존합니다.
2. Time Machine의 UI는 `src/components/replay/`, 도메인 모델은 `src/types/market.ts`, replay 데이터는 `src/data/replay.ts`, 계산은 `src/utils/replayEngine.ts`에 둡니다.
3. 실제 데이터로 교체할 때는 값만 바꾸지 말고 출처, 단위, 날짜 기준, 라이선스 정책을 함께 문서화합니다.
4. 코드 변경 후 typecheck와 production build를 실행하고, 기능 단위로 커밋합니다.
5. 작업을 넘길 때는 변경 파일, 검증 결과, 남은 위험을 `docs/handoff/`에 기록합니다.

## License and data policy

현재 저장소에는 별도의 `LICENSE` 파일이 없습니다. 배포나 외부 공유 전 사용 범위를 확정해야 합니다. 또한 현재 replay 수치는 검증된 상용·공공 데이터셋이 아니라 프로토타입용 mock 값이므로, 실제 데이터 연결 전까지는 데모 목적으로만 사용합니다.

## README references

이 README는 GitHub가 권장하는 프로젝트 목적, 유용성, 시작 방법, 도움말 중심의 구성을 따르고, Vite의 일반적인 `dev`·`build`·`preview` 개발 흐름을 반영했습니다.

- [GitHub Docs — About README files](https://docs.github.com/en/enterprise-server%403.17/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Docs — Best practices for repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/best-practices-for-repositories)
- [Vite — Getting Started](https://github.com/vitejs/vite/blob/main/docs/guide/index.md)
