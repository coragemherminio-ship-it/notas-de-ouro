create table if not exists public.mensagens (
id uuid primary key default gen_random_uuid(),
de uuid not null references auth.users(id) on delete cascade,
para uuid not null references auth.users(id) on delete cascade,
assunto text not null check (char_length(assunto) between 1 and 120),
texto text check (char_length(texto) <= 5000),
lida boolean not null default false,
apagou_de boolean not null default false,
apagou_para boolean not null default false,
criado timestamptz not null default now()
);
create index if not exists mensagens_para_idx on public.mensagens (para, criado desc);
create index if not exists mensagens_de_idx on public.mensagens (de, criado desc);
create table if not exists public.mensagem_anexos (
id uuid primary key default gen_random_uuid(),
mensagem uuid not null references public.mensagens(id) on delete cascade,
ficheiro text not null,
nome text,
mime text,
tamanho bigint not null default 0
);
create table if not exists public.bloqueios (
de uuid not null references auth.users(id) on delete cascade,
quem uuid not null references auth.users(id) on delete cascade,
primary key (de, quem)
);
create table if not exists public.perfil_links (
id uuid primary key default gen_random_uuid(),
dono uuid not null references auth.users(id) on delete cascade,
rede text not null check (rede in ('youtube','instagram','facebook','tiktok','x','linkedin','site')),
url text not null check (url ~* '^https://' and char_length(url) <= 300),
publico boolean not null default false,
unique (dono, rede)
);
alter table public.mensagens enable row level security;
alter table public.mensagem_anexos enable row level security;
alter table public.bloqueios enable row level security;
alter table public.perfil_links enable row level security;
create or replace function public.estou_na_msg(m uuid) returns boolean language sql security definer stable set search_path = public as $$ select exists (select 1 from public.mensagens where id = m and ((de = auth.uid() and not apagou_de) or (para = auth.uid() and not apagou_para))) $$;
create or replace function public.sou_remetente(m uuid) returns boolean language sql security definer stable set search_path = public as $$ select exists (select 1 from public.mensagens where id = m and de = auth.uid()) $$;
create or replace function public.anexo_para_mim(f text) returns boolean language sql security definer stable set search_path = public as $$ select exists (select 1 from public.mensagem_anexos a join public.mensagens m on m.id = a.mensagem where a.ficheiro = f and m.para = auth.uid() and not m.apagou_para) $$;
create or replace function public.bloqueado(de_ uuid, para_ uuid) returns boolean language sql security definer stable set search_path = public as $$ select exists (select 1 from public.bloqueios where de = para_ and quem = de_) $$;
drop policy if exists "msg: ver" on public.mensagens;
drop policy if exists "msg: enviar" on public.mensagens;
create policy "msg: ver" on public.mensagens for select to authenticated using ((de = auth.uid() and not apagou_de) or (para = auth.uid() and not apagou_para));
create policy "msg: enviar" on public.mensagens for insert to authenticated with check (de = auth.uid() and de <> para and not public.bloqueado(de, para));
create or replace function public.marcar_lida(m uuid) returns void language sql security definer set search_path = public as $$ update public.mensagens set lida = true where id = m and para = auth.uid() $$;
create or replace function public.apagar_mensagem(m uuid) returns boolean language plpgsql security definer set search_path = public as $$
declare r public.mensagens;
begin
select * into r from public.mensagens where id = m and (de = auth.uid() or para = auth.uid());
if r.id is null then return false; end if;
if r.de = auth.uid() then update public.mensagens set apagou_de = true where id = m; end if;
if r.para = auth.uid() then update public.mensagens set apagou_para = true where id = m; end if;
if exists (select 1 from public.mensagens where id = m and apagou_de and apagou_para) then delete from public.mensagens where id = m; return true; end if;
return false;
end $$;
grant execute on function public.marcar_lida(uuid) to authenticated;
grant execute on function public.apagar_mensagem(uuid) to authenticated;
drop policy if exists "anexo: ver" on public.mensagem_anexos;
drop policy if exists "anexo: juntar" on public.mensagem_anexos;
create policy "anexo: ver" on public.mensagem_anexos for select to authenticated using (public.estou_na_msg(mensagem));
create policy "anexo: juntar" on public.mensagem_anexos for insert to authenticated with check (public.sou_remetente(mensagem));
drop policy if exists "bloq: meus" on public.bloqueios;
create policy "bloq: meus" on public.bloqueios for all to authenticated using (de = auth.uid()) with check (de = auth.uid());
drop policy if exists "links: ver" on public.perfil_links;
drop policy if exists "links: meus" on public.perfil_links;
create policy "links: ver" on public.perfil_links for select to authenticated using (dono = auth.uid() or publico);
create policy "links: meus" on public.perfil_links for all to authenticated using (dono = auth.uid()) with check (dono = auth.uid());
grant select, insert, update, delete on public.mensagens, public.mensagem_anexos, public.bloqueios, public.perfil_links to authenticated;
insert into storage.buckets (id, name, public, file_size_limit) values ('correio', 'correio', false, 52428800) on conflict (id) do nothing;
drop policy if exists "correio-f: enviar" on storage.objects;
drop policy if exists "correio-f: ver" on storage.objects;
drop policy if exists "correio-f: apagar" on storage.objects;
create policy "correio-f: enviar" on storage.objects for insert to authenticated with check (bucket_id = 'correio' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "correio-f: ver" on storage.objects for select to authenticated using (bucket_id = 'correio' and ((storage.foldername(name))[1] = auth.uid()::text or public.anexo_para_mim(name)));
create policy "correio-f: apagar" on storage.objects for delete to authenticated using (bucket_id = 'correio' and (storage.foldername(name))[1] = auth.uid()::text);
