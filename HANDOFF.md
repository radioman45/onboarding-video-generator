# HANDOFF

## 한 줄 요약

2026-03-26 기준으로 회사 PC에서 할 수 있는 구조 작업은 거의 마무리했다.
지금 저장소는 무음 데모 렌더가 바로 되고, 집에서는 실제 로고/진행자/BGM 파일만 넣고 JSON 스위치만 바꾸면 된다.
실행법과 편집 포인트는 `USER_GUIDE.md`에 직관적으로 정리해 두었다.

## 오늘 완료한 것

- 회사/집 공용 렌더 스크립트 추가
- 텍스트/이미지 로고 전환 구조 추가
- 플레이스홀더/이미지 진행자 전환 구조 추가
- 오디오 on/off 구조 추가
- 씬별 길이 설정 가능 구조 추가
- 공식 사이트 기준 최신 수치 반영
- 계획 문서와 README 재정비

## 현재 검증된 상태

- `npm run lint` 성공
- `npm run build` 성공
- `npm run render:intro` 성공
- 출력 파일: `out/company-intro.mp4`
- 출력 스펙: `1920x1080 / 30fps / 30초 / h264`

## 집에서 다시 시작할 때 순서

1. 최신 코드 pull
2. `npm install`
3. `npm run lint`
4. `npm run render:intro`
5. 아래 에셋 파일을 추가
6. `src/data/company-intro.json`의 에셋 플래그를 변경
7. `npm run dev`로 장면 확인
8. `npm run render:intro`로 최종본 생성

## 집에서 추가할 파일

- 로고: `public/brand/logo.svg`
- 진행자: `public/presenter/host.png`
- 오디오: `public/audio/company-intro-bgm.mp3`

현재 저장소에는 위 경로만 미리 만들어 두었고 실제 파일은 없다.

## JSON에서 바꿀 값

파일: `src/data/company-intro.json`

기본값:

- `brand.mode = "text"`
- `presenter.mode = "placeholder"`
- `audio.enabled = false`

집에서 에셋을 넣은 뒤 바꿀 값:

- `brand.mode = "image"`
- `presenter.mode = "image"`
- `audio.enabled = true`

필요하면 같이 조정할 값:

- `audio.volume`
- 각 씬의 `durationInFrames`

## 회사 환경 메모

- 사내 정책 때문에 Remotion이 기본 브라우저를 자동 다운로드하지 못할 수 있다.
- 그래서 `npm run render:intro`가 설치된 Chrome/Edge 경로를 먼저 자동 탐색하게 바꿨다.
- 그래도 실패하면 PowerShell에서 아래처럼 실행하면 된다.

```powershell
$env:REMOTION_BROWSER_EXECUTABLE="C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:REMOTION_BINARIES_DIRECTORY="C:\remotion-browsers"
npm run render:intro
```

## 집 환경 메모

- 집에서는 기본 명령만으로 렌더가 될 가능성이 높다.
- 다만 에셋 파일 없이 이미지 모드나 오디오를 먼저 켜면 렌더가 실패할 수 있다.
- 순서는 반드시 "파일 추가 -> JSON 스위치 변경 -> 프리뷰 -> 렌더"로 가는 게 안전하다.

## 지금 바로 보면 되는 파일

- `src/data/company-intro.json`
- `scripts/render-intro.mjs`
- `src/components/layout/BrandMark.tsx`
- `src/components/layout/CharacterPresenter.tsx`
- `README.md`
- `PLAN.md`

## 최신 수치 기준

공식 회사 소개 페이지 기준으로 2026-03-26에 재확인했다.

- 생산능력: `27.5만 배럴/일`
- 매출: `2023년 10.1165조원`
- 임직원: `1Q 2024 말 기준 628명`

출처:

- https://www.skincheonpetrochem.com/company/overview

## 추천 마무리 순서

1. 로고부터 붙여 화면 톤을 먼저 확정
2. 진행자 이미지를 붙여 우하단 비주얼 확정
3. BGM 또는 나레이션을 넣고 `audio.volume` 조정
4. 필요하면 씬별 `durationInFrames`만 미세 조정
5. 최종본 렌더 후 문구와 수치만 최종 확인
