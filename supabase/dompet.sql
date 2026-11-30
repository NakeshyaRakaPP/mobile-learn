-- Tabel "dompet" untuk tugas Mobile Programming
-- Sumber: blog dosen (satalesmana.github.io/blog/supabase)
-- Catatan: SQL di blog kurang koma sebelum created_at, di sini sudah dibenerin.
-- Jalankan file ini di Supabase Dashboard > SQL Editor > Run.

create table dompet (
  id serial primary key,
  userId text not null,
  name text not null,
  balance integer not null default 0,
  cardBackground text not null,
  cardColor text not null,
  updated_at timestamptz default now(),
  created_at timestamptz default now()
);

-- Nyalakan Row Level Security
alter table "dompet"
  enable row level security;

-- Semua orang bisa membaca dompet
create policy "dompet is public"
  on dompet
  for select
  to anon, authenticated
  using (true);

-- User yang sudah login bisa menambah dompet
create policy "Authenticated users can insert dompet"
  on dompet
  for insert
  to authenticated
  with check (true);

-- User yang sudah login bisa mengubah dompet
create policy "Authenticated users can update dompet"
  on dompet
  for update
  to authenticated
  using (true)
  with check (true);

-- Opsional: akses Data API untuk role anon (bagian ini dari blog dosen)
grant select on public.dompet to anon;
