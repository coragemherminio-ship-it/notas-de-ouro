-- Notas de Ouro: base de dados (Supabase). Cada pessoa só mexe no que é seu.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (char_length(nome) between 1 and 40),
  instrumento text not null default 'outro' check (instrumento in ('violino','saxofone','outro')),
  bio text check (char_length(bio) <= 500),
  papel text not null default 'membro' check (papel in ('membro','moderador','admin')),
  criado timestamptz not null default now()
);

create table public.progresso (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado timestamptz not null default now()
);

create table public.topicos (
  id bigint generated always as identity primary key,
  autor uuid not null references public.profiles(id) on delete cascade,
  categoria text not null check (categoria in ('ideias','musica','imagens','videos','duvidas','geral')),
  titulo text not null check (char_length(titulo) between 3 and 140),
  corpo text not null check (char_length(corpo) between 1 and 5000),
  link_video text check (link_video is null or link_video ~* '^https://'),
  imagem text,
  oculto boolean not null default false,
  criado timestamptz not null default now()
);

create table public.respostas (
  id bigint generated always as identity primary key,
  topico bigint not null references public.topicos(id) on delete cascade,
  autor uuid not null references public.profiles(id) on delete cascade,
  corpo text not null check (char_length(corpo) between 1 and 3000),
  oculto boolean not null default false,
  criado timestamptz not null default now()
);

create table public.composicoes (
  id bigint generated always as identity primary key,
  autor uuid not null references public.profiles(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 1 and 120),
  abc text not null check (char_length(abc) <= 20000),
  publica boolean not null default false,
  licenca text not null default 'Todos os direitos reservados ao autor',
  criado timestamptz not null default now(),
  atualizado timestamptz not null default now()
);

create table public.denuncias (
  id bigint generated always as identity primary key,
  autor uuid not null references public.profiles(id) on delete cascade,
  tipo text not null check (tipo in ('topico','resposta','composicao')),
  item bigint not null,
  motivo text not null check (char_length(motivo) between 3 and 1000),
  tratada boolean not null default false,
  criado timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.progresso enable row level security;
alter table public.topicos enable row level security;
alter table public.respostas enable row level security;
alter table public.composicoes enable row level security;
alter table public.denuncias enable row level security;

create or replace function public.is_mod() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and papel in ('moderador','admin'))
$$;
revoke all on function public.is_mod() from public;
grant execute on function public.is_mod() to anon, authenticated;

create or replace function public.novo_utilizador() returns trigger
language plpgsql security definer set search_path = public as $$
declare n text; i text;
begin
  n := left(coalesce(nullif(trim(new.raw_user_meta_data->>'nome'), ''), split_part(new.email, '@', 1)), 40);
  if n is null or n = '' then n := 'Músico'; end if;
  i := new.raw_user_meta_data->>'instrumento';
  if i is null or i not in ('violino','saxofone') then i := 'outro'; end if;
  insert into public.profiles (id, nome, instrumento) values (new.id, n, i);
  return new;
end $$;
create trigger ao_criar_utilizador after insert on auth.users
  for each row execute function public.novo_utilizador();

create or replace function public.moderar(tab text, item bigint, esconder boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_mod() then raise exception 'sem permissão'; end if;
  if tab = 'topicos' then update public.topicos set oculto = esconder where id = item;
  elsif tab = 'respostas' then update public.respostas set oculto = esconder where id = item;
  else raise exception 'tabela inválida'; end if;
end $$;
revoke all on function public.moderar(text, bigint, boolean) from public;
grant execute on function public.moderar(text, bigint, boolean) to authenticated;

-- Permissões de tabela (a API só vê o que for dado aqui)
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.topicos, public.respostas, public.composicoes to anon, authenticated;
grant update (nome, instrumento, bio) on public.profiles to authenticated;
grant select, insert, update, delete on public.progresso to authenticated;
grant insert (autor, categoria, titulo, corpo, link_video, imagem), update (titulo, corpo, link_video, imagem), delete on public.topicos to authenticated;
grant insert (topico, autor, corpo), update (corpo), delete on public.respostas to authenticated;
grant insert (autor, titulo, abc, publica, licenca), update (titulo, abc, publica, licenca, atualizado), delete on public.composicoes to authenticated;
grant select, insert on public.denuncias to authenticated;
grant update (tratada) on public.denuncias to authenticated;

-- Regras por pessoa
create policy "perfis visiveis" on public.profiles for select using (true);
create policy "editar o meu perfil" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "progresso so meu" on public.progresso for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "ver topicos" on public.topicos for select using (not oculto or autor = auth.uid() or public.is_mod());
create policy "criar topico" on public.topicos for insert to authenticated with check (autor = auth.uid());
create policy "editar topico" on public.topicos for update to authenticated using (autor = auth.uid() or public.is_mod());
create policy "apagar topico" on public.topicos for delete to authenticated using (autor = auth.uid() or public.is_mod());

create policy "ver respostas" on public.respostas for select using (not oculto or autor = auth.uid() or public.is_mod());
create policy "criar resposta" on public.respostas for insert to authenticated with check (autor = auth.uid());
create policy "editar resposta" on public.respostas for update to authenticated using (autor = auth.uid() or public.is_mod());
create policy "apagar resposta" on public.respostas for delete to authenticated using (autor = auth.uid() or public.is_mod());

create policy "ver composicoes" on public.composicoes for select using (publica or autor = auth.uid());
create policy "criar composicao" on public.composicoes for insert to authenticated with check (autor = auth.uid());
create policy "editar composicao" on public.composicoes for update to authenticated using (autor = auth.uid()) with check (autor = auth.uid());
create policy "apagar composicao" on public.composicoes for delete to authenticated using (autor = auth.uid() or public.is_mod());

create policy "criar denuncia" on public.denuncias for insert to authenticated with check (autor = auth.uid());
create policy "mods veem denuncias" on public.denuncias for select to authenticated using (public.is_mod());
create policy "mods tratam denuncias" on public.denuncias for update to authenticated using (public.is_mod());

-- Imagens (máx. 2 MB, só jpg/png/webp, cada pessoa na sua pasta)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('imagens', 'imagens', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "imagens leitura" on storage.objects for select using (bucket_id = 'imagens');
create policy "imagens upload proprio" on storage.objects for insert to authenticated
  with check (bucket_id = 'imagens' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "imagens apagar proprio" on storage.objects for delete to authenticated
  using (bucket_id = 'imagens' and (storage.foldername(name))[1] = auth.uid()::text);
create or replace function public.apagar_conta() returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.apagar_conta() from public, anon;
grant execute on function public.apagar_conta() to authenticated;
