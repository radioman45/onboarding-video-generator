# TODO: 회사/집 병행 작업 체크리스트

## 완료

- [x] Remotion 프로젝트 초기화
- [x] 5개 씬 기반 30초 데모 구현
- [x] JSON 기반 콘텐츠 분리
- [x] lint / build / MP4 렌더 검증
- [x] 회사/집 공용 렌더 스크립트 추가
- [x] 로고/진행자/BGM 에셋 훅 추가
- [x] 공식 수치 재검증 후 JSON 반영
- [x] HANDOFF 문서 재작성

## 집에서 바로 할 일

- [ ] `public/brand/logo.svg` 추가
- [ ] `public/presenter/host.png` 추가
- [ ] `public/audio/company-intro-bgm.mp3` 추가
- [ ] `src/data/company-intro.json`에서 `brand.mode`를 `image`로 변경
- [ ] `src/data/company-intro.json`에서 `presenter.mode`를 `image`로 변경
- [ ] `src/data/company-intro.json`에서 `audio.enabled`를 `true`로 변경
- [ ] `npm run dev`로 장면별 시각 확인
- [ ] `npm run render:intro`로 최종본 재렌더링

## 선택 작업

- [ ] 실제 나레이션 파일 기준으로 BGM 볼륨 및 길이 재조정
- [ ] 씬별 `durationInFrames` 미세 조정
- [ ] 5분 이상 확장용 별도 JSON/컴포지션 설계
