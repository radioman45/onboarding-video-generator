# PLAN: SK 온보딩 영상 프로젝트

## 현재 상태
- v1 데모 구현과 검증이 완료되었다.
- 현재 산출물은 30초 분량의 무음 MP4 1편이다.
- 다음 계획은 에셋 고도화와 오디오 도입 여부 결정이다.

## 구현 결과
- Remotion v4.x + React 18 + TypeScript 구조로 프로젝트를 구성했다.
- 씬은 Title / Overview / Business / Vision / Ending 5개로 구현했다.
- 화면 텍스트는 `src/data/company-intro.json`, 원문 보존용 스크립트는 `src/scripts/company-intro.txt`로 분리했다.
- 공통 레이아웃, 테마 토큰, 우측 하단 프레젠터 플레이스홀더를 적용했다.

## 검증 결과
- 로컬 프리뷰 서버 실행 확인: `http://localhost:3999`
- 정적 번들 생성 확인: `npm run build`
- 린트/타입체크 통과: `npm run lint`
- 최종 렌더 산출물 확인: `out/company-intro.mp4`
- ffprobe 검증 결과: `1920x1080 / 30fps / 30.0초 / h264`

## 현재 제약
- 현재 버전에는 음성 에셋이 없어서 기본 렌더는 `--muted` 기준으로 운영한다.
- 사내 보안 정책으로 Remotion 기본 브라우저 다운로드가 차단될 수 있다.
- 브라우저 다운로드가 막히는 환경에서는 설치된 Chrome 또는 Edge 경로를 직접 넘겨야 한다.

## 다음 우선순위
1. 실제 로고, 캐릭터, 폰트 에셋 반영
2. 나레이션 또는 BGM 도입 여부 확정
3. 회사 수치 최신성 재검증 후 JSON 업데이트
4. 필요 시 5분 이상 확장 버전 설계
