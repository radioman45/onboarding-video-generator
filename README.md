# SK인천석유화학 온보딩 영상 생성기

Remotion v4, React 18, TypeScript로 만든 30초 온보딩 데모 영상 프로젝트입니다.
현재 버전은 5개 씬으로 구성된 회사소개 MP4를 로컬에서 렌더링할 수 있습니다.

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

현재 데모 MP4 렌더링:

```bash
npm run render:intro
```

## 현재 산출물

- 컴포지션 ID: `CompanyIntroVideo`
- 출력 파일: `out/company-intro.mp4`
- 스펙: `1920x1080 / 30fps / 30초 / h264`
- 씬 구성: Title / Overview / Business / Vision / Ending

## 프로젝트 구조

```text
src/
  components/
    layout/
    scenes/
  data/
  scripts/
  styles/
assets/
out/
```

- `src/data/company-intro.json`: 화면 텍스트와 수치 데이터
- `src/scripts/company-intro.txt`: 원문 스크립트 보관용
- `src/styles/theme.ts`: 색상, 간격, 타이포 토큰
- `src/components/scenes/*`: 5개 씬 구현

## 실행 메모

- 현재 데모는 음성 에셋이 없어서 기본 렌더 스크립트에 `--muted`를 사용합니다.
- 사내 보안 정책으로 Remotion 기본 브라우저 다운로드가 막히면, 설치된 Chrome 또는 Edge 경로를 `--browser-executable`로 넘겨 실행하면 됩니다.
- 렌더링 바이너리 경로를 수동 지정해야 하는 환경이면 `--binaries-directory` 옵션을 함께 사용하면 됩니다.

## 인수인계

- 집 노트북이나 다른 개발 환경에서 이어서 작업할 때는 `HANDOFF.md`를 먼저 확인하면 됩니다.
