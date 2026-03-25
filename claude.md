# CLAUDE.md — SK 온보딩 영상 프로젝트 작업 규칙

## 프로젝트 정체성
- SK인천석유화학 신입/경력 구성원 온보딩 영상을 Remotion(React 기반 영상 프레임워크)으로 제작
- 1차 목표: 30초 회사소개 데모 영상 (내부 보고/설득용)
- 로컬 Windows 환경에서 클라우드 없이 실행

## 기술 스택 (변경 금지)
- Remotion v4.x + React 18 + TypeScript
- Node.js v18+ / ffmpeg (환경 검증 항목)
- 렌더링: `npx remotion render` (로컬 전용)
- 클라우드 서비스 사용 금지 (Remotion Lambda, AWS 등 불가)

## 코딩 규칙
1. 모든 컴포넌트는 TypeScript (.tsx)로 작성
2. 씬(Scene) 단위로 컴포넌트 분리: `src/components/scenes/`
3. 텍스트 콘텐츠는 `src/data/*.json`에서 import — 하드코딩 금지
4. 나레이션 스크립트는 `src/scripts/*.txt`에서 관리
5. 색상/폰트 등 디자인 토큰은 `src/styles/theme.ts`에 집중
6. 한글 인코딩: UTF-8 필수
7. 소스/에셋 경로에는 한글/공백 사용 금지 (기획 문서 파일은 예외)

## 디자인 규칙
- 레이아웃: 1920x1080 (FHD), 30fps
- 배경: 깔끔한 단색 또는 그라데이션 (SK 브랜드 컬러 기반)
- 우측 하단: 캐릭터 프레젠터 영역 (300x400px) — 1차에서는 플레이스홀더
- 텍스트: 핵심 키워드 중심, 수치 강조, 미니멀
- 애니메이션: spring() 기반 부드러운 전환, 과도한 효과 금지

## 작업 흐름
1. 작업 전 루트의 `TODO.md` 확인 → 현재 체크리스트 항목 수행
2. 작업 완료 시 루트의 `TODO.md`에서 해당 항목 체크 `[x]`
3. 방향이 불확실하면 루트의 `TECHSPEC.md` 참조 (등대 문서)
4. 진행 상황/이슈는 루트의 `PROGRESS.md`에 기록
5. 현재 문서 세트는 리포지토리 루트 기준으로 관리하고, `docs/` 디렉토리는 실제 생성 전까지 사용하지 않음

## 절대 하지 말 것
- 클라우드 API 호출 (Remotion Lambda, 외부 TTS API 등)
- node_modules 내부 수정
- 기존 파일 삭제 (수정만 허용)
- TODO.md에 없는 작업 임의 수행
