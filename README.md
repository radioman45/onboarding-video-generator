# SK인천석유화학 온보딩 영상 생성기

Remotion v4, React 18, TypeScript 기반의 로컬 전용 온보딩 영상 프로젝트다.
현재 기준으로 30초 데모 영상은 회사 PC에서 빌드와 MP4 렌더링까지 검증되었고,
집 환경에서 실제 브랜드/캐릭터/오디오 에셋만 연결하면 바로 완성도를 높일 수 있게 구조를 정리해 두었다.

실행, 대본 입력, 디자인 수정 위치를 한 번에 보려면 `USER_GUIDE.md`를 먼저 보면 된다.

## 현재 상태

- 컴포지션 ID: `CompanyIntroVideo`
- 출력 파일: `out/company-intro.mp4`
- 스펙: `1920x1080 / 30fps / 30초 / h264`
- 씬 구성: Title / Overview / Business / Vision / Ending
- 기본 렌더 모드: 무음(`audio.enabled=false`)

## 주요 명령

의존성 설치:

```bash
npm install
```

스튜디오 실행:

```bash
npm run dev
```

브라우저 자동 오픈 없이 스튜디오 실행:

```bash
npm run dev:no-open
```

정적 번들 생성:

```bash
npm run build
```

검증 포함 렌더링:

```bash
npm run render:intro
```

린트 + 타입체크:

```bash
npm run lint
```

## 렌더 스크립트 동작

`npm run render:intro`는 `scripts/render-intro.mjs`를 통해 다음을 자동 처리한다.

- `src/data/company-intro.json`의 `audio.enabled` 값을 읽어 무음 렌더 여부 결정
- 사내 PC에서 브라우저 자동 다운로드가 막혀도 설치된 Chrome/Edge 경로를 자동 탐색
- 필요 시 `REMOTION_BROWSER_EXECUTABLE`, `REMOTION_BINARIES_DIRECTORY`, `REMOTION_OUTPUT`, `REMOTION_FORCE_MUTED` 환경 변수 사용

PowerShell 예시:

```powershell
$env:REMOTION_BROWSER_EXECUTABLE="C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:REMOTION_BINARIES_DIRECTORY="C:\remotion-browsers"
npm run render:intro
```

## 집에서 붙일 수 있게 열어둔 에셋 훅

- 브랜드 로고: `public/brand/logo.svg`
- 진행자 캐릭터: `public/presenter/host.png`
- 배경음악: `public/audio/company-intro-bgm.mp3`

에셋 파일을 넣은 뒤 `src/data/company-intro.json`에서 아래 값을 바꾸면 된다.

- `brand.mode`: `text` -> `image`
- `presenter.mode`: `placeholder` -> `image`
- `audio.enabled`: `false` -> `true`

주의:

- 파일이 없는 상태에서 `image` 모드나 `audio.enabled=true`를 켜면 렌더가 실패할 수 있다.
- 회사 PC에서는 기본값 그대로 두고 무음/플레이스홀더 기준으로 유지하는 것이 안전하다.

## 데이터와 구성

- `src/data/company-intro.json`: 화면 텍스트, 오디오 설정, 브랜드/진행자 에셋 설정, 공식 수치 출처
- `src/data/company-intro.ts`: JSON 검증 및 씬 타이밍 정규화
- `src/components/layout/BrandMark.tsx`: 텍스트/이미지 로고 전환
- `src/components/layout/CharacterPresenter.tsx`: 플레이스홀더/이미지 진행자 전환
- `scripts/render-intro.mjs`: 회사/집 공용 렌더 엔트리

## 최신 수치 반영

`src/data/company-intro.json`의 개요 씬은 공식 회사 소개 페이지 기준으로 2026-03-26에 다시 맞췄다.

- 생산능력: `27.5만 배럴/일`
- 매출: `2023년 10.1165조원`
- 임직원: `1Q 2024 말 기준 628명`

공식 출처:

- https://www.skincheonpetrochem.com/company/overview

## 인수인계

집이나 다른 환경에서 이어서 작업할 때는 `HANDOFF.md`를 먼저 보면 된다.
