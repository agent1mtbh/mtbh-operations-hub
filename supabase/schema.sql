create extension if not exists "pgcrypto";

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('policy','sop','template','governance','control','download')),
  status text not null check (status in ('draft','active','archived')),
  version text not null,
  owner text not null,
  tags text[] not null default '{}',
  summary text not null,
  markdown_content text not null,
  file_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists documents_category_idx on public.documents(category);
create index if not exists documents_status_idx on public.documents(status);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists documents_set_updated_at on public.documents;
create trigger documents_set_updated_at
before update on public.documents
for each row execute procedure public.set_updated_at();

alter table public.documents enable row level security;

-- No-auth mode for internal hub (adjust for production hardening)
drop policy if exists "Allow read access to all" on public.documents;
create policy "Allow read access to all"
on public.documents for select
using (true);

drop policy if exists "Allow insert access to all" on public.documents;
create policy "Allow insert access to all"
on public.documents for insert
with check (true);

-- Storage bucket setup (run in SQL editor)
insert into storage.buckets (id, name, public)
values ('mtbh-operations-hub-files', 'mtbh-operations-hub-files', false)
on conflict (id) do nothing;

-- Storage policies
create policy "Allow uploads to mtbh bucket"
on storage.objects for insert
to public
with check (bucket_id = 'mtbh-operations-hub-files');

create policy "Allow reads from mtbh bucket"
on storage.objects for select
to public
using (bucket_id = 'mtbh-operations-hub-files');
