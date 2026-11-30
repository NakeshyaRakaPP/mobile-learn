-- Migrasi tabel dompet ke skema repo latihan dosen
-- (satalesmana/react-native-latihan)
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor > Run,
-- SEBELUM menjalankan aplikasi versi patch ini.
--
-- Yang diubah:
-- 1. Nama kolom camelCase ("userId", "cardBackground", "cardColor")
--    menjadi lowercase persis dosen (user_id, cardbackground, cardcolor).
-- 2. Isi cardbackground yang tadinya kode hex warna diubah jadi id tema
--    dosen (indigo, emerald, sunset, midnight, ocean).
-- 3. Isi cardcolor disesuaikan ke warna aksen dosen.
-- Data dompet yang sudah ada TIDAK hilang, hanya nama kolom dan
-- nilai temanya yang disesuaikan.

alter table dompet rename column "userId" to user_id;
alter table dompet rename column "cardBackground" to cardbackground;
alter table dompet rename column "cardColor" to cardcolor;

update dompet set cardbackground = case cardbackground
  when '#4E0189' then 'indigo'
  when '#16A34A' then 'emerald'
  when '#F97316' then 'sunset'
  when '#111827' then 'midnight'
  when '#2563EB' then 'ocean'
  else 'indigo'
end;

update dompet set cardcolor = case cardcolor
  when '#FFD700' then '#E4CF5A'
  when '#E5E7EB' then '#C9D1DB'
  when '#22D3EE' then '#B3E5FC'
  else cardcolor
end;

notify pgrst, 'reload schema';
