-- Tabel transaksi untuk fitur Cash-In / Cash-Out.
-- Jalankan SEKALI di Supabase Dashboard > SQL Editor > Run,
-- sebelum menjalankan aplikasi versi patch ini.
-- Tabel dompet harus sudah ada (dari tugas sebelumnya).

create table transaksi (
  id serial primary key,
  user_id text,
  dompet_id integer references dompet(id) on delete cascade,
  type text,
  title text,
  amount integer default 0,
  status text default 'Berhasil',
  created_at timestamp with time zone default now()
);

alter table transaksi enable row level security;

create policy "Public can view transaksi"
  on transaksi for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert transaksi"
  on transaksi for insert
  to authenticated
  with check (true);

create policy "Authenticated can update transaksi"
  on transaksi for update
  to authenticated
  using (true)
  with check (true);
