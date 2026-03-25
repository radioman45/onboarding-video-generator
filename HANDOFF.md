# HANDOFF

## 현재 상태

- v1 데모 구현 완료
- 로컬 프리뷰, 번들, MP4 렌더링까지 검증 완료
- 현재 기본 산출물은 무음 MP4 1편

## 검증된 산출물

- 컴포지션 ID: `CompanyIntroVideo`
- 출력 경로: `out/company-intro.mp4`
- 스펙: `1920x1080 / 30fps / 30초 / h264`
- 씬 구성: Title / Overview / Business / Vision / Ending

## 집 노트북에서 바로 할 일

1. 저장소 clone
2. Node.js 24 계열 설치 확인
3. `npm install`
4. `npm run lint`
5. `npm run dev` 또는 `npm run dev:no-open`
6. `npm run render:intro`

## 권장 환경

- Node.js: `v24.13.0` 기준 검증
- npm: `11.6.2`
- ffmpeg: 설치 권장
- 브라우저: Chrome 또는 Edge 설치 권장

## 회사 PC에서 있었던 제약

- Remotion 기본 Chrome Headless Shell 다운로드가 사내 정책으로 차단됨
- 해당 환경에서는 `--browser-executable`와 `--binaries-directory`를 수동 지정해서 우회함
- 집 노트북처럼 보안 제약이 적은 환경에서는 기본 명령만으로 동작할 가능성이 높음

## 실행 메모

- 현재 데모는 음성 에셋이 없어서 `npm run render:intro`가 `--muted`를 사용함
- 실제 음성이나 BGM을 넣기 전까지는 무음 렌더를 기준으로 유지하는 것이 안전함
- 콘텐츠 수정 진실 소스는 `src/data/company-intro.json`
- 원문 보관본은 `src/scripts/company-intro.txt`

## 주요 파일

- `src/Root.tsx`: 컴포지션 등록
- `src/Composition.tsx`: 5개 씬 시퀀싱
- `src/data/company-intro.json`: 화면 데이터
- `src/styles/theme.ts`: 색상/간격/타이포 토큰
- `src/components/layout/SceneLayout.tsx`: 공통 레이아웃
- `src/components/layout/CharacterPresenter.tsx`: 우측 하단 플레이스홀더

## 다음 작업 후보

- 실제 로고, 폰트, 캐릭터 에셋 반영
- 나레이션 또는 BGM 도입
- 회사 수치 최신성 재검증
- 5분 이상 확장 버전 설계

## 참고 문서

- `README.md`: 실행 명령과 프로젝트 개요
- `TECHSPEC.md`: 요구사항과 구현 결과
- `PROGRESS.md`: 작업 로그와 이슈 로그
- `TODO.md`: 완료 항목과 다음 백로그
