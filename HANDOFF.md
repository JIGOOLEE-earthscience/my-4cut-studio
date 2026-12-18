# MY 4CUT STUDIO — 프로젝트 인수인계 및 개발 로드맵

> **작성일:** 2026-12-18  
> **목적:** 갤럭시탭 S11 브라우저에서 실행하는 행사(졸업식 등)용 인생네컷 포토부스 웹 앱(PWA) 제작  
> **이 문서의 용도:** GitHub 저장소에 프로토타입 HTML(`index.html`)과 함께 올려두고, Claude에서 이어서 개발·배포하기 위한 컨텍스트 및 작업 명세서

## 1. 프로젝트 배경 및 목표

- **대상 기기:** Samsung Galaxy Tab S11 (Android, Chrome / Samsung Internet 브라우저 전체화면 및 앱 고정 모드 활용)
- **핵심 사용자 흐름:**
  1. 전면 카메라 거울 모드 미리보기 + 카운트다운 4컷 자동 촬영
  2. 기본 프레임 또는 직접 제작한 투명 PNG 프레임과 고해상도 합성
  3. 완성 이미지를 클라우드 스토리지에 자동 업로드
  4. 생성된 다운로드 URL을 QR 코드로 화면에 표시 → 방문객이 스마트폰으로 스캔해 즉시 저장

## 2. 현재까지 완료된 작업 (v0.1 프로토타입)

단일 파일 웹 앱 프로토타입 `galaxy_tab_4cut_photobooth.html`이 완성되어 있습니다. (GitHub 저장소에 `index.html`로 커밋하면 바로 배포 가능합니다.)

### 기술 스택 및 외부 의존성

- **UI / 스타일:** Tailwind CSS (`https://cdn.tailwindcss.com/3.4.17`), Lucide Icons (`https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`)
- **QR 생성:** `qrcode-generator` (`https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js`)
- **브라우저 네이티브 API:** `navigator.mediaDevices.getUserMedia` (전면 카메라), HTML5 `Canvas 2D` (프레임 합성), `Web Audio API` (카운트다운 비프·셔터음 합성)

### 구현 완료 기능 목록

| 단계 | 구현된 기능 | 비고 |
| :--- | :--- | :--- |
| **1. 촬영** | 전면 카메라 실시간 미리보기 (`4:3` 비율), 좌우 반전 토글 | 카메라 권한이 없거나 PC/샌드박스 환경일 때 **가상 카메라(데모 모드)** 자동 폴백 지원 |
| **1. 촬영** | 3초 / 5초 자동 연속 4컷 촬영 및 수동 1컷씩 촬영 | 촬영 중단(`AbortController`), 컷별 개별 재촬영, 기존 사진 불러오기 테스트 지원 |
| **1. 촬영** | 실시간 5종 필터 (`원본`, `흑백`, `웜 빈티지`, `쿨 톤`, `소프트 핑크`) | CSS 미리보기 및 Canvas 합성 필터 동기화 |
| **2. 프레임** | 레이아웃 2종 (`1×4 클래식 스트립`, `2×2 포토카드`) | 고해상도 Canvas 실시간 합성 |
| **2. 프레임** | 기본 프레임 테마 6종 + **커스텀 투명 PNG 프레임 덮어쓰기** | 하단 브랜드/행사 문구 입력, 촬영 날짜 스탬프 ON/OFF 지원 |
| **3. QR 저장** | 완성본 PNG 즉시 다운로드 + QR 코드 생성 | 현재는 **로컬 테스트 QR 모드** 및 선택적 **ImgBB API 업로드** 연동 상태 |
| **공통 UX** | 셔터음 음소거 토글, 전체화면 전환, 모달·토스트 UI | `localStorage` 설정 저장(`try/catch` 보호) |

### 현재 Canvas 출력 규격 및 슬롯 좌표

커스텀 투명 PNG 프레임 제작 및 향후 코드 수정 시 참고할 정확한 픽셀 좌표입니다.

- **1×4 클래식 스트립 (`600 × 1800 px`)**
  - 슬롯 1: `x: 42, y: 46, w: 516, h: 374`
  - 슬롯 2: `x: 42, y: 444, w: 516, h: 374`
  - 슬롯 3: `x: 42, y: 842, w: 516, h: 374`
  - 슬롯 4: `x: 42, y: 1240, w: 516, h: 374`
  - 하단 문구/날짜 중심: `y: 1705`
- **2×2 포토카드 (`1200 × 1800 px`)**
  - 슬롯 1: `x: 54, y: 66, w: 530, h: 720`
  - 슬롯 2: `x: 616, y: 66, w: 530, h: 720`
  - 슬롯 3: `x: 54, y: 822, w: 530, h: 720`
  - 슬롯 4: `x: 616, y: 822, w: 530, h: 720`
  - 하단 문구/날짜 중심: `y: 1672`

## 3. 앞으로 진행할 작업 (로드맵)

> **2026-12-18 v0.2 업데이트:** 폴더 구조 정리, Supabase Storage(JPEG 0.9) 업로드, `download.html`, PWA(manifest·sw·아이콘), `frames/frames.json` 프리셋 프레임 로더 완료. RLS는 `supabase/setup.sql`로 적용(INSERT만 허용, 목록 조회 방지를 위해 SELECT는 열지 않음). 설정 방법은 `README.md` 참고.

### Phase 1. GitHub 배포 및 갤럭시탭 S11 실기기 테스트 (최우선)

- [ ] 현재 `galaxy_tab_4cut_photobooth.html`을 GitHub 저장소 루트에 `index.html`로 커밋
- [ ] **GitHub Pages** 활성화하여 `https://<username>.github.io/<repo>/` HTTPS 테스트 URL 확보 *(안드로이드 브라우저는 `https://`에서만 카메라 권한 허용)*
- [ ] 갤럭시탭 S11 크롬/삼성 인터넷에서 실카메라 화각, 좌우 반전, 타이머 속도, 가로/세로 화면 배치 점검

### Phase 2. 전용 클라우드 저장소 연동 (Supabase Storage 전환)

본격적인 행사(졸업식 등)에서는 ImgBB 대신 직접 관리할 수 있는 **Supabase Storage**로 교체하는 것을 권장합니다.
- **선택 이유:** 카드 등록 없이 무료 플랜으로 파일 저장 1GB, 월 전송량 5GB(캐시 전송량 5GB 별도) 제공 (Firebase Storage는 2026년 2월부터 Blaze 종량제 전환 및 카드 등록 필수)
- **구현 작업:**
  - [ ] Supabase 프로젝트 생성 및 공개(Public) Storage 버킷(예: `photobooth`) 생성
  - [x] 버킷 RLS 정책 설정 (익명 `INSERT` 허용, `SELECT` 허용, `DELETE/UPDATE` 차단)
  - [x] 업로드 전 Canvas 이미지를 PNG 대신 **고화질 JPEG(`image/jpeg`, quality `0.9`, 약 300~500KB)**로 변환해 저장 공간·다운로드 속도 최적화
  - [x] 기존 ImgBB 업로드 코드를 Supabase Storage 업로드(`@supabase/supabase-js` 또는 REST API)로 교체하고 반환된 Public URL로 QR 생성
  - [x] *(선택)* 스마트폰에서 QR 스캔 시 이미지가 바로 열리고 "사진 저장하기" 버튼이 크게 보이는 간단한 다운로드 랜딩 페이지(`download.html?img=...`) 추가

### Phase 3. 졸업식 행사 맞춤 UX 및 PWA 고도화

- [x] **PWA 설정 추가:** `manifest.json` 및 아이콘 추가 → 갤럭시탭 홈 화면에 앱처럼 설치해 브라우저 주소창 없이 전체화면 실행
- [ ] **졸업식 전용 프레임 추가:** 기본 테마에 졸업식 테마 추가 및 `/frames/` 폴더에 커스텀 투명 PNG 에셋 사전 등록(매번 파일 업로드할 필요 없이 클릭으로 선택)
- [ ] **키오스크 자동 리셋:** 3단계(QR 화면)에서 일정 시간(예: 60초) 지나거나 "새 손님 촬영 시작"을 누르면 자동으로 1단계 대기 화면으로 복귀
- [ ] *(선택)* 6컷 또는 8컷 연속 촬영 후 베스트 4컷을 골라 합성하는 모드 추가

### Phase 4. 행사 당일 현장 운영 준비

- [ ] 갤럭시탭 S11 **설정 → 보안 및 개인정보 보호 → 앱 고정(Pin app)** 활성화 (방문객 이탈 방지)
- [ ] 화면 자동 꺼짐 해제, 상시 충전 케이블 및 보조 LED 조명 연결
- [ ] 행사 전날 Supabase 프로젝트 활성 상태 확인(무료 플랜 7일 미사용 시 일시 정지 방지) 및 현장 Wi-Fi/핫스팟 업로드 속도 리허설

## 4. Claude에서 바로 이어서 작업하기 위한 추천 시작 프롬프트

GitHub 저장소에 `index.html`과 이 문서를 올린 뒤, Claude에 아래와 같이 요청하면 바로 이어서 작업할 수 있습니다.

```text
저장소의 HANDOFF.md와 index.html을 먼저 읽어줘.
지금은 ImgBB 기반 프로토타입 상태인데, 졸업식 행사에 쓸 수 있도록 다음 작업을 순서대로 진행하고 싶어.

1. GitHub Pages로 바로 배포 가능한 폴더 구조(index.html, manifest.json, frames/ 등)로 정리해 줘.
2. ImgBB 대신 Supabase Storage에 고화질 JPEG(약 0.9 품질)로 업로드하고 Public URL로 QR을 생성하도록 수정해 줘.
3. 모바일에서 QR을 스캔했을 때 사진을 편하게 저장할 수 있는 download.html 페이지도 함께 만들어 줘.
```
