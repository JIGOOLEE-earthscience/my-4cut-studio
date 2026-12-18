// =====================================================================
// MY 4CUT STUDIO — 배포 설정 파일
// ---------------------------------------------------------------------
// Supabase 대시보드 → Project Settings → API 에서 복사한 값입니다.
//  - supabaseUrl     : Project URL (끝이 .supabase.co 까지만!)
//  - supabaseAnonKey : anon public 키 (공개용이라 저장소에 올려도 됩니다.
//                      service_role / sb_secret_ 키는 절대 넣지 마세요!)
// 비워두면 앱은 "로컬 테스트 QR 모드"로 동작합니다.
// =====================================================================
window.MY4CUT_CONFIG = {
  supabaseUrl: 'https://ufraserubfuwjbinarnp.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmcmFzZXJ1YmZ1d2piaW5hcm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MzQ2NzQsImV4cCI6MjExMzExMDY3NH0.95llEhVNFWgp4Otncp2XniX2sEpQa8l_Q5aXZD-5QnY',
  bucket: 'photobooth',       // supabase/setup.sql 에서 만든 버킷 이름

  jpegQuality: 0.9,           // 업로드 JPEG 품질 (0.85~0.92 권장)

  // QR이 가리킬 download.html 주소의 기준 URL.
  // 비워두면 현재 페이지 주소 기준으로 자동 계산합니다(GitHub Pages에서는 비워두면 됨).
  publicBaseUrl: '',

  // 기본 하단 문구 (행사 이름이 없을 때 사진 하단에 들어감)
  defaultFooterText: 'MY 4CUT STUDIO',

  // 행사 이름: 상단과 사진 하단 문구에 표시. 탭의 [설정]에서 기기별로 바꿀 수도 있어요.
  eventName: '',

  // 아무 조작이 없을 때 처음 화면으로 돌아가는 시간(초). 0 이면 끔.
  idleResetSec: 120,

  // QR 화면을 띄운 뒤 처음 화면으로 돌아가는 시간(초). 0 이면 끔.
  qrResetSec: 90,

  // 촬영할 때부터 화사하게(뽀샤시) 보정. 0 = 끔, 1 = 기본, 2 = 강하게 (0.5처럼 소수도 가능)
  // 촬영 화면의 [화사하게 ON/OFF] 버튼으로 그때그때 끌 수도 있어요.
  softLook: 1.5,

  // '여기를 보세요' 화살표의 가로 위치(화면 왼쪽 0 ~ 오른쪽 100, %). 갤럭시탭 가로 모드 전면 카메라 = 50
  cameraCueX: 50
};
