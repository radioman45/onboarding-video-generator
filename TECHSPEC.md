# TECHSPEC: SK인천석유화학 온보딩 영상
> 최종 업데이트: 2026-03-26
> 상태: Implemented (v1 데모 + 회사/집 브리지 구조 완료)

## 1. Problem Statement

- 온보딩 설명 자료가 정적 문서 중심이라 몰입도와 재사용성이 낮다.
- 보안이 강한 회사 PC와 상대적으로 자유로운 집 환경을 오가며 작업해야 한다.
- 따라서 코드 구조는 회사 PC에서 최대한 끝내고, 실제 에셋 연결만 집에서 하게 만드는 전략이 필요하다.

## 2. Goal

- 회사 PC에서 로컬 전용으로 30초 데모 영상 렌더를 안정적으로 완료한다.
- 집에서는 로고, 진행자 이미지, 오디오 파일만 연결해 빠르게 완성도를 올린다.
- 숫자 변경이나 문구 수정은 `src/data/company-intro.json` 한 곳에서 처리한다.

## 3. Implemented Features

- 5개 씬 기반 30초 데모
- JSON 기반 콘텐츠 분리
- 공통 레이아웃과 씬별 애니메이션
- 텍스트/이미지 로고 전환
- 플레이스홀더/이미지 진행자 전환
- 오디오 on/off 전환
- 회사/집 공용 렌더 스크립트
- 공식 수치 출처 보관

## 4. Current Non-goals

- 실제 나레이션 파일 제작
- 실제 브랜드 가이드 반영 완료본 제작
- 5분 이상 확장 버전 완성
- 클라우드 렌더링과 CI/CD

## 5. Key Files

- `src/data/company-intro.json`
- `src/data/company-intro.ts`
- `src/components/layout/SceneLayout.tsx`
- `src/components/layout/BrandMark.tsx`
- `src/components/layout/CharacterPresenter.tsx`
- `scripts/render-intro.mjs`

## 6. Data Model Summary

`src/data/company-intro.json`은 아래 범위를 포함한다.

- `meta`: fps, 해상도, 기본 씬 길이
- `brand`: 텍스트/이미지 로고 설정
- `presenter`: 플레이스홀더/이미지 진행자 설정
- `audio`: 오디오 사용 여부와 볼륨
- `sources`: 수치 출처와 기준일
- `scenes`: 화면 문구와 씬별 길이

## 7. Runtime Notes

- 기본값은 `audio.enabled=false`라서 무음 렌더가 안전한 기본값이다.
- 회사 PC에서는 `scripts/render-intro.mjs`가 Chrome/Edge 실행 파일을 자동 탐색한다.
- 이미지 모드나 오디오 활성화는 실제 파일이 준비된 뒤에만 켜야 한다.

## 8. Verified Output

- `npm run lint`
- `npm run build`
- `npm run render:intro`
- `out/company-intro.mp4`

## 9. Official Data Refresh

공식 회사 소개 페이지 기준으로 2026-03-26에 아래 값을 재확인했다.

- 생산능력: `27.5만 배럴/일`
- 매출: `2023년 10.1165조원`
- 임직원: `1Q 2024 말 기준 628명`

출처:

- https://www.skincheonpetrochem.com/company/overview
