-- Notas de Ouro: salas de videochamada (estudo, aulas abertas, sala de professores).
-- Correr UMA vez no SQL Editor, depois de admin2.sql e professores.sql. Pode ser repetido.

create or replace function public.eh_professor() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.professores where user_id = auth.uid() and estado = 'aprovado')
$$;
revoke all on function public.eh_professor() from public;
grant execute on function public.eh_professor() to authenticated;

create table if not exists public.salas (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('estudo','aula','professores')),
  titulo text not null check (char_length(titulo) between 3 and 80),
  descricao text check (descricao is null or char_length(descricao) <= 400),
  instrumento text not null default 'geral' check (instrumento in ('violino','saxofone','teoria','geral')),
  nivel text not null default 'todos' check (nivel in ('todos','iniciante','intermedio','avancado')),
  inicio timestamptz not null default now(),
  duracao_min integer not null default 60 check (duracao_min between 15 and 240),
  max_pessoas integer not null default 8 check (max_pessoas between 2 and 25),
  dono uuid not null references public.profiles(id) on delete cascade,
  estado text not null default 'aberta' check (estado in ('aberta','encerrada','oculta')),
  criado timestamptz not null default now()
);
create index if not exists salas_estado_idx on public.salas (estado, inicio);
alter table public.salas enable row level security;

drop policy if exists "salas ver" on public.salas;
create policy "salas ver" on public.salas for select to authenticated using (
  public.is_mod() or dono = auth.uid() or (estado <> 'oculta' and (tipo <> 'professores' or public.eh_professor()))
);
drop policy if exists "salas criar" on public.salas;
create policy "salas criar" on public.salas for insert to authenticated with check (
  dono = auth.uid() and estado = 'aberta' and not public.suspenso()
  and (tipo = 'estudo' or public.eh_professor() or public.is_mod())
);
drop policy if exists "salas editar" on public.salas;
create policy "salas editar" on public.salas for update to authenticated using (dono = auth.uid() or public.is_mod()) with check (dono = auth.uid() or public.is_mod());
drop policy if exists "salas apagar" on public.salas;
create policy "salas apagar" on public.salas for delete to authenticated using (dono = auth.uid() or public.is_mod());
grant select, insert, update, delete on public.salas to authenticated;

-- Máximo de 3 salas abertas por pessoa; quem não é moderador não pode reabrir nem ocultar
create or replace function public.salas_guarda() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if (select count(*) from public.salas where dono = new.dono and estado = 'aberta' and inicio + make_interval(mins => duracao_min) > now()) >= 3 then
      raise exception 'Já tens 3 salas abertas. Encerra uma antes de criar outra.';
    end if;
    if new.inicio < now() - interval '5 minutes' then new.inicio := now(); end if;
  elsif not public.is_mod() then
    if new.estado = 'oculta' or (old.estado <> 'aberta' and new.estado = 'aberta') then new.estado := old.estado; end if;
    new.dono := old.dono; new.tipo := old.tipo;
  end if;
  return new;
end $$;
drop trigger if exists salas_guarda on public.salas;
create trigger salas_guarda before insert or update on public.salas for each row execute function public.salas_guarda();

create table if not exists public.sala_denuncias (
  id bigint generated always as identity primary key,
  sala uuid not null references public.salas(id) on delete cascade,
  autor uuid not null default auth.uid() references auth.users(id) on delete cascade,
  motivo text not null check (char_length(motivo) between 3 and 500),
  tratada boolean not null default false,
  criado timestamptz not null default now()
);
alter table public.sala_denuncias enable row level security;
drop policy if exists "sd criar" on public.sala_denuncias;
create policy "sd criar" on public.sala_denuncias for insert to authenticated with check (autor = auth.uid());
drop policy if exists "sd mod" on public.sala_denuncias;
create policy "sd mod" on public.sala_denuncias for all to authenticated using (public.is_mod()) with check (public.is_mod());
grant select, insert, update, delete on public.sala_denuncias to authenticated;

insert into public.config_site (chave, valor) values ('salas_ativas', 'true') on conflict (chave) do nothing;
