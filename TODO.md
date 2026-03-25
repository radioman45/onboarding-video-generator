# TODO: SK 온보딩 영상 프로젝트

## 문서/정합성
- [x] 루트 문서 기준으로 참조 경로 통일 (`docs/...` 제거)
- [x] 문서 상태와 실제 디렉토리 상태 불일치 항목 정리
- [x] 진행 현황 문서에 환경 검증 결과 반영

## Phase 0: 환경 검증
- [x] Node.js 버전 확인 (`v24.13.0`)
- [x] npm 버전 확인 (`11.6.2`)
- [x] npm 외부 레지스트리 접근 확인 (`npm ping` 성공)
- [x] `ffmpeg` 사용 가능 여부 확인 (`ffmpeg version 8.0.1`)
- [x] `npx create-video@latest` 기준 Remotion 프로젝트 생성 경로 검증
- [x] 로컬 프리뷰 (`npm run dev` / `remotion studio --no-open`) 성공 확인
- [x] MP4 렌더링 성공 확인 (`out/company-intro.mp4`)

## Phase 1: 프로젝트 스캐폴딩 준비
- [x] 표준 폴더 구조 확정 (`src/components/scenes`, `src/data`, `src/scripts`, `src/styles`, `assets`)
- [x] 디자인 토큰 정의 범위 확정 (`theme.ts`)
- [x] 콘텐츠/스크립트 파일 분리 기준 확정

## Phase 2: 콘텐츠 기획 준비
- [x] `회사소개시나리오.md`를 30초 / 5씬 기준으로 축약
- [x] 씬별 핵심 메시지와 수치 확정
- [x] 플레이스홀더 캐릭터 사용 범위 확정

## Phase 3: 구현 및 검증
- [x] 5개 씬 구현 완료
- [x] JSON 데이터와 씬 컴포넌트 연결 완료
- [x] 공통 레이아웃/플레이스홀더 프레젠터 적용 완료
- [x] `npm run lint` 통과
- [x] `npm run build` 통과
- [x] `ffprobe`로 산출물 스펙 검증 완료

## Next Backlog
- [ ] 실제 로고/캐릭터 에셋 반영
- [ ] 나레이션 또는 BGM 도입
- [ ] 회사 수치 최신성 재검증 후 JSON 업데이트
