# MY 4CUT STUDIO

갤럭시탭 브라우저에서 돌아가는 행사용 인생네컷 포토부스 웹앱(PWA).
촬영 → 프레임 합성 → **Supabase Storage에 JPEG 업로드** → QR 스캔으로 스마트폰에 저장.

## 폴더 구조

```
├─ index.html            포토부스 앱 (촬영·합성·QR)
├─ download.html         QR 스캔 시 열리는 "사진 저장하기" 페이지
├─ config.js             ★ Supabase URL / anon key 넣는 곳
├─ manifest.json         PWA 설정 (홈 화면 설치 시 전체화면 실행)
├─ sw.js                 서비스워커 (네트워크 우선, 끊기면 캐시 사용)
├─ icons/                앱 아이콘
├─ frames/
│   ├─ frames.json       행사 전용 프레임 목록
│   └─ *.png             투명 PNG 프레임
├─ supabase/setup.sql    버킷·보안정책 생성 SQL
├─ .nojekyll             GitHub Pages가 파일을 그대로 서빙하도록
└─ HANDOFF.md            인수인계·로드맵 문서
```

## 1. Supabase 준비 (약 5분)

1. https://supabase.com 에서 새 프로젝트 생성 (무료 플랜, 리전은 Seoul 권장)
2. 왼쪽 **SQL Editor** → `supabase/setup.sql` 내용을 붙여넣고 **Run**
   - `photobooth` 공개 버킷 생성 (JPEG만, 파일당 5MB 이하)
   - 익명 **업로드(INSERT)만** 허용. 수정·삭제·목록조회는 불가
3. **Project Settings → API** 에서
   - `Project URL` → `config.js`의 `supabaseUrl`
   - `anon public` 키 → `config.js`의 `supabaseAnonKey`
   - ⚠️ `service_role` 키는 절대 넣지 마세요 (앱이 거부하도록 막아 두었습니다)

> anon 키는 원래 브라우저에 공개되는 용도의 키라 GitHub에 올려도 괜찮습니다.
> 실제 권한은 위 SQL의 정책이 결정합니다.

## 2. GitHub Pages 배포

1. 이 폴더 전체를 GitHub 저장소 루트에 올리기
2. 저장소 **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save
3. 1~2분 후 `https://<아이디>.github.io/<저장소명>/` 접속 (https라서 카메라 권한 OK)

## 3. 갤럭시탭 설치

- 크롬: 메뉴 ⋮ → **홈 화면에 추가 / 앱 설치** → 아이콘으로 실행하면 주소창 없이 전체화면
- 삼성 인터넷: 메뉴 → **현재 페이지 추가 → 홈 화면**

## 4. 행사 전용 프레임 추가

1. 투명 PNG를 만듭니다. 사진 칸 좌표:
   - 1×4 스트립 `600×1800`: 슬롯 x42 / y46·444·842·1240 / 516×374
   - 2×2 포토카드 `1200×1800`: 슬롯 x54·616 / y66·822 / 530×720
2. `frames/` 폴더에 넣고 `frames/frames.json`에 등록:
   ```json
   { "frames": [
     { "name": "2027 졸업식", "strip": "grad-strip.png", "grid": "grad-grid.png" }
   ] }
   ```
   한쪽 레이아웃만 만들었다면 해당 키만 넣어도 됩니다.
3. **프레임** 단계(레이아웃 다음 화면)의 **캐릭터 · 행사 프레임**에서 탭 한 번으로 선택
   (고른 레이아웃에 맞는 이미지가 있는 프레임만 보여요)

**사진 칸 위치가 위 좌표와 다른 그림**이면 프레임 항목에 `slots`(사진 칸 4개, `[x, y, w, h]`)를 넣으면 됩니다.
사진은 칸보다 3px 정도 크게 깔리고 프레임 그림이 가장자리를 덮어요.

**하단 문구(행사 이름·날짜)** 가 그림 위에 보여야 하면 `footer`로 위치를 정합니다.
없으면 그림 아래에 깔려서 안 보일 수 있어요(그림에 빈 자리가 없을 때는 일부러 비워 두면 됩니다).
긴 행사 이름은 `maxWidth`에 맞춰 작아지고, 많이 길면 띄어쓰기 자리에서 두 줄로 나뉩니다.

그림 파일은 PNG 대신 **WebP(투명 지원)** 도 됩니다. 용량이 PNG의 1/5 정도라 불러오기가 빨라요.

```json
{ "name": "치이카와", "strip": "chiikawa-strip.png", "grid": "chiikawa-grid.png",
  "slots":  { "strip": [[85,120,430,302], [85,467,430,302], [85,813,430,302], [85,1160,430,302]],
              "grid":  [[145,253,417,566], [638,253,417,566], [145,906,417,566], [638,906,417,566]] },
  "footer": { "strip": { "y": 1535, "size": 30, "maxWidth": 380, "color": "#6B4A3A", "sub": "#9A7B69" },
              "grid":  { "y": 1590, "size": 40, "maxWidth": 440, "color": "#6B4A3A", "sub": "#9A7B69" } } }
```

## 5. 행사 이름 · 자동 초기화 (v1.0)

- 행사 이름: 탭 오른쪽 위 ⚙ **설정 → 행사 이름**에 입력하면 상단 `MY 4CUT STUDIO · 행사 이름`,
  사진 하단 문구, 휴대폰 저장 페이지 제목에 함께 표시됩니다. (그 기기에만 저장)
  모든 기기에 같은 이름을 쓰려면 `config.js`의 `eventName`에 넣으세요.
- 자동 초기화: 촬영 중 아무 조작이 없으면 `config.js`의 `idleResetSec`(기본 120초) 뒤 처음 화면으로 돌아갑니다.
  상단 오른쪽에 남은 시간이 표시되고, `0`으로 두면 꺼집니다.
- QR 화면은 `qrResetSec`(기본 90초) 뒤 무조건 처음 화면으로 돌아갑니다. (화면을 만져도 연장되지 않음)
- 촬영 화면 상단의 **"여기를 보세요" 화살표**는 전면 카메라 위치(가로 모드 화면 위 가운데)를 가리킵니다.
  기기마다 카메라 위치가 다르니 **설정(톱니바퀴) → '여기를 보세요' 위치**에서 좌우·상하 슬라이더와 버튼으로 맞추세요.
  움직이는 동안 화면 위쪽 화살표가 바로 따라 움직이고, 그 기기에 저장돼요(펀치홀 카메라처럼 화면 안쪽에 있으면 상하를 내려 주세요).
  모든 기기의 기본값은 `config.js`의 `cameraCueX`(좌우, 0~100 %)와 `cameraCueY`(상하, 위에서 몇 px, 0~300, 기본 2)로 정합니다.
- 화사한 보정: 촬영하는 순간 밝기를 올리고 대비를 낮춰 부드럽게(뽀샤시) 찍힙니다. 세기는 `softLook`
  (0 끔, 1 기본, 2 강하게), 촬영 화면의 **화사하게 ON/OFF** 버튼으로 바로 끌 수도 있어요.

- 필터 8종: 원본, 흑백, 웜 빈티지, 쿨 톤, 소프트 핑크, 클리어, 필름, 비비드 (`index.html`의 `getCanvasFilterString`에서 수정)

## 촬영 순서

레이아웃 → 프레임 → 6컷 촬영 → 4장 고르기 → 꾸미기(필터·문구) → QR 받기

## 동작 방식

- 완성 시 캔버스를 `image/jpeg` 품질 0.9로 변환 → `photobooth/YYYYMMDD/<16자 난수>.jpg`로 업로드
- QR 내용: `https://.../download.html?id=YYYYMMDD/xxxx.jpg` (짧은 주소라 QR이 덜 촘촘함)
- `download.html`은 사진을 보여주고 **사진 저장하기** 버튼 제공
  (공유 시트 → 다운로드 → Supabase `?download=` 순으로 시도, 실패 시 길게 눌러 저장 안내)
- Supabase 미설정 또는 업로드 실패 시 "로컬 테스트 QR"로 대체 표시

## 로컬 테스트

`config.js`, `frames.json`을 읽으려면 파일을 더블클릭하지 말고 간이 서버로 여세요:

```powershell
npx serve .
```

## 행사 후 정리

Supabase 대시보드 → Storage → `photobooth` → 날짜 폴더 선택 → 삭제.
무료 플랜은 1주일 미사용 시 일시정지되므로 **행사 전날 대시보드 접속**으로 활성 상태를 확인하세요.
