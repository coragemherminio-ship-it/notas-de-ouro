-- Saxovyon: material privado de cada utilizador (partituras externas, gravações, documentos de aula).
-- Correr UMA vez no Supabase: SQL Editor > New query > colar tudo > Run.
-- Tudo é privado: só o dono vê, altera ou apaga. Nada fica público.

create table if not exists public.material (
  id uuid primary key default gen_random_uuid(),
  dono uuid not null references auth.users(id) on delete cascade,
  tipo text not null default 'partitura' check (tipo in ('partitura','gravacao','documento','audio','video','outro')),
  titulo text not null check (char_length(titulo) between 1 and 120),
  nota text check (char_length(nota) <= 2000),
  pasta text check (char_length(pasta) <= 60),
  ficheiro text not null,
  mime text,
  tamanho bigint not null default 0 check (tamanho >= 0),
  ref text,
  duracao integer,
  criado timestamptz not null default now()
);
create index if not exists material_dono_idx on public.material (dono, criado desc);
alter table public.material enable row level security;

drop policy if exists "material: ver o meu" on public.material;
drop policy if exists "material: criar o meu" on public.material;
drop policy if exists "material: alterar o meu" on public.material;
drop policy if exists "material: apagar o meu" on public.material;
create policy "material: ver o meu" on public.material for select to authenticated using (dono = auth.uid());
create policy "material: criar o meu" on public.material for insert to authenticated with check (dono = auth.uid());
create policy "material: alterar o meu" on public.material for update to authenticated using (dono = auth.uid()) with check (dono = auth.uid());
create policy "material: apagar o meu" on public.material for delete to authenticated using (dono = auth.uid());
grant select, insert, update, delete on public.material to authenticated;

-- Limite de espaço por pessoa: 1 GB (ajustável aqui).
create or replace function public.material_limite() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select coalesce(sum(tamanho), 0) from public.material where dono = new.dono) + new.tamanho > 1073741824 then
    raise exception 'Espaço pessoal cheio (limite de 1 GB). Apaga material antigo para continuar.';
  end if;
  return new;
end $$;
drop trigger if exists material_limite_t on public.material;
create trigger material_limite_t before insert on public.material for each row execute function public.material_limite();

-- Armazém privado (cada pessoa só mexe na sua pasta).
insert into storage.buckets (id, name, public, file_size_limit)
values ('material', 'material', false, 104857600)
on conflict (id) do update set public = false, file_size_limit = 104857600;

drop policy if exists "material ler proprio" on storage.objects;
drop policy if exists "material enviar proprio" on storage.objects;
drop policy if exists "material alterar proprio" on storage.objects;
drop policy if exists "material apagar proprio" on storage.objects;
create policy "material ler proprio" on storage.objects for select to authenticated
  using (bucket_id = 'material' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "material enviar proprio" on storage.objects for insert to authenticated
  with check (bucket_id = 'material' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "material alterar proprio" on storage.objects for update to authenticated
  using (bucket_id = 'material' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "material apagar proprio" on storage.objects for delete to authenticated
  using (bucket_id = 'material' and (storage.foldername(name))[1] = auth.uid()::text);
