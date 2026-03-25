# TECHSPEC: SK인천석유화학 온보딩 영상 — 30초 데모
> 최종 업데이트: 2026-03-25
> 상태: Implemented (v1 데모 렌더링 및 검증 완료)

## 1. Problem Statement
- **문제**: 온보딩 설명 자료가 PPT/PDF 형태로만 존재하여
  구성원 몰입도가 낮고, 내용 변경 시 재작업 비용이 높음
- **해결 목표**: 코드 기반 영상 생성 시스템으로
  콘텐츠 변경 시 JSON 수정 → 자동 재렌더링 파이프라인 구축

## 2. Target Users & Use Cases

| 사용자 유형 | 특성 | 핵심 니즈 |
|------------|------|-----------|
| HR 담당자 | 온보딩 콘텐츠 관리 | 쉽게 내용 수정, 빠르게 영상 재생성 |
| 신입/경력 구성원 | 입사 초기 정보 습득 | 짧고 핵심적인 회사/제도 안내 |
| 팀장/임원 | 의사결정자 | 데모 시연으로 투자 판단 |

### Use Case 1: 30초 데모 시연
- **상황**: HR 담당자가 "영상 온보딩" 도입을 팀장에게 제안
- **행동**: 30초 데모 영상을 시연
- **결과**: 투자/확장 승인 획득

### Use Case 2: 콘텐츠 업데이트
- **상황**: 매출 수치가 변경됨
- **행동**: `src/data/company-intro.json`에서 수치 수정 → 재렌더링
- **결과**: 5분 이내 새 영상 생성

## 3. Must-have Features (1차 데모)
- [x] Remotion 프로젝트 로컬 실행 확인
- [x] 5개 씬 구성 (타이틀, 개요, 사업, 비전, 엔딩)
- [x] 씬 전환 애니메이션 (fade/slide)
- [x] 우측 하단 캐릭터 영역 (플레이스홀더)
- [x] 콘텐츠 JSON 분리 (하드코딩 금지)
- [x] 1920x1080 / 30fps MP4 렌더링
- [x] 30초 길이

## 4. Non-goals (1차에서 제외)
- ❌ 음성 나레이션 연동 (2차에서 추가)
- ❌ 실제 캐릭터 에셋 적용 (별도 제작 후 교체)
- ❌ BGM 삽입 (2차에서 추가)
- ❌ HR제도/복지 영상 (1차는 회사소개만)
- ❌ 클라우드 렌더링
- ❌ CI/CD 파이프라인

## 5. Acceptance Criteria

| 기준 | 조건 | 검증 방법 |
|------|------|-----------|
| 영상 생성 | out/company-intro.mp4 존재 | 파일 확인 |
| 영상 길이 | 27~33초 | ffprobe 확인 |
| 해상도 | 1920x1080 | ffprobe 확인 |
| 씬 수 | 5개 이상 | 영상 재생 확인 |
| 텍스트 가독성 | 한글 깨짐 없음 | 육안 확인 |
| 콘텐츠 분리 | JSON 수정 후 재렌더링 성공 | 수치 변경 테스트 |
| 로컬 전용 | 외부 API 호출 0건 | 네트워크 모니터링 |

## 6. Constraints
- **프레임워크**: Remotion v4.x + React 18 + TypeScript
- **환경**: Windows, Node.js v18+, ffmpeg 설치됨
- **네트워크**: 초기 npm install 시에만 인터넷 필요, 이후 오프라인 가능
- **시간**: 1차 데모는 반나절 이내 완성 목표
- **보안**: 사내 자료 외부 유출 금지, 로컬에서만 처리

## 7. Planned Project Structure

```text
src/
  components/
    scenes/
      TitleScene.tsx
      OverviewScene.tsx
      BusinessScene.tsx
      VisionScene.tsx
      EndingScene.tsx
    layout/
      SceneLayout.tsx
      CharacterPresenter.tsx
  data/
    company-intro.json
  scripts/
    company-intro.txt
  styles/
    theme.ts
  Root.tsx
  Composition.tsx
assets/
  fonts/
  images/
out/
```

- `src/data/company-intro.json`: 씬별 텍스트, 수치, 강조 키워드, 전환 타입 보관
- `src/scripts/company-intro.txt`: 원문 나레이션 보관. 1차 데모는 음성 없이 참조용으로만 유지
- `src/styles/theme.ts`: 색상, 타이포, spacing, 강조 스타일 토큰 정의
- `assets/images`: 로고, 배경, 플레이스홀더 캐릭터 이미지 저장

## 8. Data Separation Rules
- 하드코딩 금지 대상: 회사명, 숫자 수치, 씬 제목, 강조 키워드, 엔딩 문구
- 컴포넌트에 남겨도 되는 것: 레이아웃 계산, 애니메이션 타이밍, 스타일 매핑
- JSON 최소 필드:
  - `meta`: 제목, duration, fps
  - `scenes`: `id`, `title`, `headline`, `bullets`, `highlightNumbers`, `transition`
- 스크립트 파일은 원문 보존용이며, 화면 노출 텍스트의 진실 소스는 JSON으로 통일

## 9. 30-Second Demo Content Plan

### Scene 1: Title / 0-6s
- 목적: 회사 소개 시작과 브랜드 인지
- 화면 텍스트 초안:
  - `SK인천석유화학`
  - `온보딩 30초 소개`
  - `Welcome`
- 근거: 원문 인사말 [회사소개시나리오.md](회사소개시나리오.md) 1-2행

### Scene 2: Overview / 6-12s
- 목적: 회사의 규모를 숫자로 인지
- 화면 텍스트 초안:
  - `1969 설립`
  - `27.5만 배럴/일`
  - `매출 10.7조원`
- 근거: 원문 회사 개요 [회사소개시나리오.md](회사소개시나리오.md) 17-19행

### Scene 3: Core Business / 12-18s
- 목적: 정유/화학 핵심 사업과 주요 제품 요약
- 화면 텍스트 초안:
  - `정유 + 석유화학`
  - `휘발유 · 경유 · 항공유 · 선박유`
  - `파라자일렌 · 벤젠`
- 근거: 원문 사업 소개 [회사소개시나리오.md](회사소개시나리오.md) 37-45행

### Scene 4: Future Vision / 18-24s
- 목적: 에너지 전환 대응 메시지 제시
- 화면 텍스트 초안:
  - `Hydrogen`
  - `Renewable`
  - `SAF`
- 근거: 원문 미래 사업 [회사소개시나리오.md](회사소개시나리오.md) 45행

### Scene 5: Ending / 24-30s
- 목적: 긍정적 마무리와 조직 메시지 전달
- 화면 텍스트 초안:
  - `안전과 성장`
  - `지역과 함께`
  - `에너지의 미래`
- 근거: 원문 SHE/상생 메시지 [회사소개시나리오.md](회사소개시나리오.md) 47-68행

## 10. Content Reduction Principles
- 1차 데모는 원문 전체 재현이 아니라 내부 설득용 30초 티저로 해석한다.
- 한 씬당 핵심 메시지는 1개, 보조 bullet은 최대 3개로 제한한다.
- 문장형 나레이션은 줄이고 숫자와 명사형 키워드 위주로 재구성한다.
- SHE 상세 설명, 공정 상세 설명, 지역 상생 상세 사례는 1차 데모에서 축약한다.

## 11. Presenter Placeholder Spec
- 위치: 우측 하단 고정
- 크기: 300x400px
- 역할: 진행자 존재감만 전달, 실제 캐릭터 에셋 도입 전까지 실루엣 또는 단색 박스 사용
- 씬별 동작: 동일 위치 유지, fade 또는 y축 20~30px 내 진입만 허용

## 12. Implementation Result
- Remotion v4 템플릿 기반으로 프로젝트를 구성했다.
- `src/data/company-intro.json`, `src/scripts/company-intro.txt`, `src/styles/theme.ts` 분리를 적용했다.
- 공통 레이아웃과 5개 씬 컴포넌트를 구현했다.
- 로컬 프리뷰 서버와 정적 번들 생성을 확인했다.
- 최종 산출물 `out/company-intro.mp4`를 생성하고 `ffprobe`로 스펙을 검증했다.

## 13. Runtime Notes
- 현재 버전에는 음성 에셋이 없어서 기본 렌더는 `--muted`를 사용한다.
- 사내 네트워크에서 Remotion 기본 브라우저 다운로드가 차단되면 설치된 Chrome 또는 Edge 경로를 `--browser-executable`로 전달해야 한다.
- 필요 시 `--binaries-directory` 옵션으로 렌더 바이너리 경로를 직접 지정할 수 있다.
