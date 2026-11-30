-- Tabel dompet dibuat ulang dari nol dengan skema persis
-- repo latihan dosen (satalesmana/react-native-latihan).
-- Jalankan di Supabase Dashboard > SQL Editor > Run.
--
-- PERINGATAN: baris pertama menghapus tabel dompet lama
-- beserta semua isinya. Pakai file ini hanya kalau memang
-- mau mulai bersih. Kalau dompet lama mau dipertahankan,
-- pakai migrasi-dompet-dosen.sql saja.

drop table if exists dompet;

create table dompet (
  id serial primary key,
  user_id text,
  name text,
  balance integer default 0,
  cardbackground text,
  cardcolor text,
  updated_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

alter table dompet enable row level security;

create policy "Public can view dompet"
  on dompet for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert dompet"
  on dompet for insert
  to authenticated
  with check (true);

create policy "Authenticated can update dompet"
  on dompet for update
  to authenticated
  using (true)
  with check (true);
