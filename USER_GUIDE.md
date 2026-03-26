# USER GUIDE

## 이 문서가 답하는 것

이 문서는 아래 질문에 바로 답하도록 정리했다.

- 어떻게 실행하나?
- 대본이나 문구는 어디에 넣나?
- 디자인은 어디서 바꾸나?
- 로고, 캐릭터, 음악은 어디에 넣나?
- 최종 MP4는 어떻게 뽑나?

## 1. 가장 빠른 실행 순서

처음 실행:

```bash
npm install
npm run dev
```

최종 영상 렌더:

```bash
npm run render:intro
```

코드 문제 확인:

```bash
npm run lint
```

## 2. 무엇을 바꾸고 싶을 때 어디를 수정하나

| 하고 싶은 일 | 수정할 파일 |
|--------------|-------------|
| 화면에 나오는 문구 수정 | `src/data/company-intro.json` |
| 원문 대본 보관/수정 | `src/scripts/company-intro.txt` |
| 색상, 폰트, 간격 수정 | `src/styles/theme.ts` |
| 공통 화면 틀 수정 | `src/components/layout/SceneLayout.tsx` |
| 로고 표시 방식 수정 | `src/components/layout/BrandMark.tsx` |
| 진행자 영역 수정 | `src/components/layout/CharacterPresenter.tsx` |
| 각 씬 레이아웃 수정 | `src/components/scenes/*.tsx` |
| 렌더 실행 방식 수정 | `scripts/render-intro.mjs` |

중요:

- 실제 화면 텍스트의 진실 소스는 `src/data/company-intro.json`이다.
- `src/scripts/company-intro.txt`는 원문 대본 보관용이다.
- 즉, 대본을 길게 적어두는 곳과 화면에 바로 노출되는 텍스트는 분리되어 있다.

## 3. 실행 방법

### 개발용 미리보기

```bash
npm run dev
```

- Remotion Studio가 열린다.
- 씬 단위로 내용을 바로 확인할 수 있다.
- 브라우저 자동 오픈이 싫으면 아래 명령을 쓴다.

```bash
npm run dev:no-open
```

### 최종 MP4 만들기

```bash
npm run render:intro
```

- `out/company-intro.mp4`가 생성된다.
- 기본값은 무음 렌더다.
- 오디오를 켜려면 `src/data/company-intro.json`에서 `audio.enabled`를 `true`로 바꿔야 한다.

### 회사 PC에서 렌더가 안 될 때

사내 정책 때문에 브라우저 다운로드가 막히는 경우가 있다.
그럴 때는 PowerShell에서 아래처럼 경로를 지정하고 실행한다.

```powershell
$env:REMOTION_BROWSER_EXECUTABLE="C:\Program Files\Google\Chrome\Application\chrome.exe"
$env:REMOTION_BINARIES_DIRECTORY="C:\remotion-browsers"
npm run render:intro
```

## 4. 대본과 화면 문구 넣는 법

### A. 화면에 바로 보이는 문구 수정

파일:

```text
src/data/company-intro.json
```

이 파일의 `scenes` 배열 안에 각 씬의 문구가 들어 있다.

- `title`: 씬 큰 제목
- `headline`: 부제목
- `bullets`: 본문 문구
- `highlightNumbers`: 숫자나 키워드 강조
- `tags`: 하단 태그
- `durationInFrames`: 씬 길이

예시:

```json
{
  "id": "overview",
  "title": "회사의 규모를 숫자로",
  "headline": "짧게 봐도 기억에 남는 핵심 지표",
  "bullets": [
    "1969년 출범한 인천의 대표 에너지 기업",
    "수도권 에너지 공급 기지 역할 수행",
    "1Q 2024 말 기준 임직원 628명"
  ],
  "highlightNumbers": ["1969 설립", "27.5만 배럴/일", "2023 매출 10.1조원"],
  "durationInFrames": 180
}
```

### B. 원문 대본 보관

파일:

```text
src/scripts/company-intro.txt
```

여기는 발표용 원문이나 전체 나레이션 초안을 넣는 곳이다.
현재 렌더는 이 파일을 직접 읽지 않는다.
즉, 대본을 수정한 뒤 화면 문구에도 반영하려면 `src/data/company-intro.json`도 같이 바꿔야 한다.

## 5. 디자인 수정 방법

### 색상, 폰트, 기본 톤

파일:

```text
src/styles/theme.ts
```

여기서 바꾸는 것:

- 전체 배경색
- 씬별 그라디언트
- 강조색
- 폰트 패밀리
- 기본 텍스트 색

### 공통 레이아웃

파일:

```text
src/components/layout/SceneLayout.tsx
```

여기서 바꾸는 것:

- 제목/본문 위치
- 여백
- 배경 글로우
- 공통 헤더/브랜드 위치
- 진행자 패널 배치

### 씬별 레이아웃

파일:

```text
src/components/scenes/TitleScene.tsx
src/components/scenes/OverviewScene.tsx
src/components/scenes/BusinessScene.tsx
src/components/scenes/VisionScene.tsx
src/components/scenes/EndingScene.tsx
```

여기서 바꾸는 것:

- 카드 배열 방식
- 텍스트 크기
- 숫자 강조 형태
- 씬마다 다른 배치

### 로고

파일:

```text
src/components/layout/BrandMark.tsx
```

- 텍스트 로고로 보일지
- 실제 이미지 로고로 보일지
- 크기와 정렬을 어떻게 할지

### 진행자 캐릭터 영역

파일:

```text
src/components/layout/CharacterPresenter.tsx
```

- 플레이스홀더 유지
- 실제 이미지 사용
- 우하단 카드 크기와 모션

## 6. 로고, 캐릭터, 음악 넣는 법

### 로고

파일 위치:

```text
public/brand/logo.svg
```

그리고 `src/data/company-intro.json`에서:

```json
"brand": {
  "mode": "image"
}
```

### 진행자 이미지

파일 위치:

```text
public/presenter/host.png
```

그리고 `src/data/company-intro.json`에서:

```json
"presenter": {
  "mode": "image"
}
```

### 배경음악

파일 위치:

```text
public/audio/company-intro-bgm.mp3
```

그리고 `src/data/company-intro.json`에서:

```json
"audio": {
  "enabled": true,
  "volume": 0.14
}
```

주의:

- 파일이 없는데 `image` 또는 `audio.enabled=true`를 먼저 켜면 렌더가 실패할 수 있다.
- 순서는 항상 `파일 추가 -> JSON 값 변경 -> 미리보기 -> 렌더`가 안전하다.

## 7. 씬 길이 수정

각 씬 길이는 `src/data/company-intro.json`의 `durationInFrames`로 조정한다.

기준:

- 30fps 환경에서 `180프레임 = 6초`
- 30fps 환경에서 `150프레임 = 5초`
- 30fps 환경에서 `210프레임 = 7초`

예시:

```json
"durationInFrames": 210
```

총 길이는 코드에서 자동 합산된다.

## 8. 자주 쓰는 작업 순서

### 문구만 수정하고 다시 뽑기

1. `src/data/company-intro.json` 수정
2. `npm run dev`로 확인
3. `npm run render:intro`

### 디자인 톤만 바꾸기

1. `src/styles/theme.ts` 수정
2. 필요하면 `SceneLayout.tsx` 수정
3. `npm run dev`
4. `npm run render:intro`

### 실제 브랜딩 버전 만들기

1. `public/brand/logo.svg` 추가
2. `public/presenter/host.png` 추가
3. `public/audio/company-intro-bgm.mp3` 추가
4. `src/data/company-intro.json`에서 관련 플래그 변경
5. `npm run dev`
6. `npm run render:intro`

## 9. 추천 편집 원칙

- 긴 문장은 `company-intro.txt`에 두고, 화면에는 짧게 압축해서 넣는다.
- 숫자와 키워드는 `highlightNumbers`에 넣는 쪽이 보기 좋다.
- 디자인을 건드리기 전에 먼저 `theme.ts`만 바꿔도 분위기가 크게 달라진다.
- 회사 환경에서는 무음/플레이스홀더 기본값을 유지하는 편이 안전하다.

## 10. 함께 보면 좋은 문서

- `README.md`: 프로젝트 개요
- `HANDOFF.md`: 회사/집 인수인계
- `PLAN.md`: 현재 작업 계획
