-- =====================================================================
-- MY 4CUT STUDIO — Supabase Storage 초기 설정
-- Supabase 대시보드 → SQL Editor 에 통째로 붙여넣고 Run 하세요.
-- =====================================================================

-- 1) 공개(Public) 버킷 생성: JPEG만, 파일당 최대 5MB
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photobooth', 'photobooth', true, 5242880, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2) 익명 업로드(INSERT)만 허용
--    - 공개 버킷이므로 사진 "보기"는 Public URL로 정책 없이 가능합니다.
--    - SELECT 정책을 따로 열지 않는 이유: SELECT를 열면 anon 키로 버킷 안의
--      "모든 사진 목록"을 조회할 수 있게 됩니다. 파일명은 추측 불가능한 난수라서
--      QR을 받은 사람만 자기 사진에 접근할 수 있도록 목록 조회는 막아 둡니다.
--    - UPDATE / DELETE 정책은 만들지 않으므로 익명 사용자는 수정·삭제 불가.
drop policy if exists "photobooth anon insert" on storage.objects;
create policy "photobooth anon insert"
  on storage.objects
  for insert
  to anon, authenticated
  with check (
    bucket_id = 'photobooth'
    and lower(storage.extension(name)) = 'jpg'
  );

-- (참고) 행사 후 사진 일괄 삭제는 대시보드 Storage 화면에서
--        폴더(날짜별: 예 20261218/) 단위로 선택 삭제하면 됩니다.
