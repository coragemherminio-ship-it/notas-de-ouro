-- Notas de Ouro: painel de administração (planos, subscrições, pagamentos, anúncios, definições, auditoria).
-- Correr UMA vez no SQL Editor do projeto (depois de schema.sql e admin.sql). Pode ser corrido outra vez sem estragar nada.

alter table public.profiles add column if not exists suspenso boolean not null default false;
alter table public.profiles add column if not exists suspenso_motivo text;

create table if not exists public.planos (
  id text primary key check (id ~ '^[a-z0-9-]{2,30}$'),
  nome text not null check (char_length(nome) between 1 and 60),
  descricao text,
  preco_mensal integer check (preco_mensal is null or preco_mensal >= 0),   -- em cêntimos
  preco_anual integer check (preco_anual is null or preco_anual >= 0),
  moeda text not null default 'EUR',
  funcionalidades text[] not null default '{}',
  link_mensal text check (link_mensal is null or link_mensal ~* '^https://'),
  link_anual text check (link_anual is null or link_anual ~* '^https://'),
  ativo boolean not null default false,
  destaque boolean not null default false,
  ordem integer not null default 0,
  criado timestamptz not null default now()
);

create table if not exists public.subscricoes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plano text not null references public.planos(id) on update cascade,
  estado text not null default 'ativa' check (estado in ('ativa','cancelada','expirada')),
  periodo text not null default 'mensal' check (periodo in ('mensal','anual','vitalicio','oferta')),
  origem text not null default 'manual',
  inicio timestamptz not null default now(),
  fim timestamptz,
  notas text,
  criado timestamptz not null default now()
);

create table if not exists public.pagamentos (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  subscricao bigint references public.subscricoes(id) on delete set null,
  valor integer not null check (valor <> 0),                                   -- cêntimos (negativo = reembolso)
  moeda text not null default 'EUR',
  metodo text,
  nota text,
  data timestamptz not null default now()
);

create table if not exists public.anuncios (
  id bigint generated always as identity primary key,
  texto text not null check (char_length(texto) between 1 and 300),
  tipo text not null default 'info' check (tipo in ('info','aviso','novidade')),
  ativo boolean not null default true,
  de timestamptz not null default now(),
  ate timestamptz,
  criado timestamptz not null default now()
);

create table if not exists public.config_site (
  chave text primary key,
  valor jsonb not null,
  atualizado timestamptz not null default now()
);

create table if not exists public.auditoria (
  id bigint generated always as identity primary key,
  admin uuid,
  acao text not null,
  alvo text,
  detalhe jsonb,
  criado timestamptz not null default now()
);

alter table public.planos enable row level security;
alter table public.subscricoes enable row level security;
alter table public.pagamentos enable row level security;
alter table public.anuncios enable row level security;
alter table public.config_site enable row level security;
alter table public.auditoria enable row level security;

drop policy if exists "planos publicos" on public.planos;
create policy "planos publicos" on public.planos for select using (ativo or public.is_admin());
drop policy if exists "planos admin" on public.planos;
create policy "planos admin" on public.planos for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "subs minhas" on public.subscricoes;
create policy "subs minhas" on public.subscricoes for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "subs admin" on public.subscricoes;
create policy "subs admin" on public.subscricoes for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "pagamentos admin" on public.pagamentos;
create policy "pagamentos admin" on public.pagamentos for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "anuncios publicos" on public.anuncios;
create policy "anuncios publicos" on public.anuncios for select using ((ativo and de <= now() and (ate is null or ate > now())) or public.is_admin());
drop policy if exists "anuncios admin" on public.anuncios;
create policy "anuncios admin" on public.anuncios for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "config publica" on public.config_site;
create policy "config publica" on public.config_site for select using (true);      -- não guardar segredos aqui
drop policy if exists "config admin" on public.config_site;
create policy "config admin" on public.config_site for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "auditoria admin" on public.auditoria;
create policy "auditoria admin" on public.auditoria for select to authenticated using (public.is_admin());

grant select on public.planos, public.anuncios, public.config_site to anon, authenticated;
grant select, insert, update, delete on public.planos, public.subscricoes, public.pagamentos, public.anuncios, public.config_site to authenticated;
grant select on public.auditoria to authenticated;

-- Registo automático das ações do administrador
create or replace function public.admin_log(acao text, alvo text default null, detalhe jsonb default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  insert into public.auditoria (admin, acao, alvo, detalhe) values (auth.uid(), acao, alvo, detalhe);
end $$;
revoke all on function public.admin_log(text, text, jsonb) from public;
grant execute on function public.admin_log(text, text, jsonb) to authenticated;

-- Contas suspensas não podem publicar
create or replace function public.suspenso() returns boolean
language sql security definer set search_path = public stable as $$
  select coalesce((select suspenso from public.profiles where id = auth.uid()), false)
$$;
revoke all on function public.suspenso() from public;
grant execute on function public.suspenso() to authenticated;

drop policy if exists "criar topico" on public.topicos;
create policy "criar topico" on public.topicos for insert to authenticated with check (autor = auth.uid() and not public.suspenso());
drop policy if exists "criar resposta" on public.respostas;
create policy "criar resposta" on public.respostas for insert to authenticated with check (autor = auth.uid() and not public.suspenso());
drop policy if exists "criar composicao" on public.composicoes;
create policy "criar composicao" on public.composicoes for insert to authenticated with check (autor = auth.uid() and not public.suspenso());

create or replace function public.admin_suspender(alvo uuid, suspender boolean, motivo text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  if alvo = auth.uid() then raise exception 'não podes suspender a tua própria conta'; end if;
  update public.profiles set suspenso = suspender, suspenso_motivo = case when suspender then motivo else null end where id = alvo;
  insert into public.auditoria (admin, acao, alvo, detalhe) values (auth.uid(), case when suspender then 'suspender' else 'reativar' end, alvo::text, jsonb_build_object('motivo', motivo));
end $$;
revoke all on function public.admin_suspender(uuid, boolean, text) from public;
grant execute on function public.admin_suspender(uuid, boolean, text) to authenticated;

-- Números do painel
create or replace function public.admin_kpis() returns jsonb
language plpgsql security definer set search_path = public, auth stable as $$
declare mrr numeric;
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  select coalesce(sum(case s.periodo when 'mensal' then coalesce(p.preco_mensal, 0) when 'anual' then coalesce(p.preco_anual, 0) / 12.0 else 0 end), 0)
    into mrr from public.subscricoes s join public.planos p on p.id = s.plano
    where s.estado = 'ativa' and (s.fim is null or s.fim > now()) and s.origem <> 'oferta';
  return jsonb_build_object(
    'utilizadores', (select count(*) from public.profiles),
    'novos7', (select count(*) from public.profiles where criado > now() - interval '7 days'),
    'novos30', (select count(*) from public.profiles where criado > now() - interval '30 days'),
    'ativos7', (select count(*) from auth.users where last_sign_in_at > now() - interval '7 days'),
    'ativos30', (select count(*) from auth.users where last_sign_in_at > now() - interval '30 days'),
    'violino', (select count(*) from public.profiles where instrumento = 'violino'),
    'saxofone', (select count(*) from public.profiles where instrumento = 'saxofone'),
    'suspensos', (select count(*) from public.profiles where suspenso),
    'topicos', (select count(*) from public.topicos),
    'respostas', (select count(*) from public.respostas),
    'composicoes', (select count(*) from public.composicoes),
    'denuncias', (select count(*) from public.denuncias where not tratada),
    'subs_ativas', (select count(*) from public.subscricoes where estado = 'ativa' and (fim is null or fim > now())),
    'mrr', round(mrr),
    'receita_total', (select coalesce(sum(valor), 0) from public.pagamentos),
    'receita_30', (select coalesce(sum(valor), 0) from public.pagamentos where data > now() - interval '30 days')
  );
end $$;
revoke all on function public.admin_kpis() from public;
grant execute on function public.admin_kpis() to authenticated;

create or replace function public.admin_serie(dias integer default 30)
returns table (dia date, novos bigint)
language plpgsql security definer set search_path = public stable as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  return query
    select d::date, (select count(*) from public.profiles p where p.criado::date = d::date)
    from generate_series(current_date - (greatest(dias, 1) - 1), current_date, interval '1 day') d order by 1;
end $$;
revoke all on function public.admin_serie(integer) from public;
grant execute on function public.admin_serie(integer) to authenticated;

create or replace function public.admin_utilizadores2()
returns table (id uuid, nome text, email text, instrumento text, papel text, criado timestamptz, ultimo_acesso timestamptz, suspenso boolean, suspenso_motivo text, plano text)
language plpgsql security definer set search_path = public, auth stable as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  return query
    select p.id, p.nome, u.email::text, p.instrumento, p.papel, p.criado, u.last_sign_in_at, p.suspenso, p.suspenso_motivo,
      (select s.plano from public.subscricoes s where s.user_id = p.id and s.estado = 'ativa' and (s.fim is null or s.fim > now()) order by s.inicio desc limit 1)
    from public.profiles p join auth.users u on u.id = p.id
    order by p.criado desc;
end $$;
revoke all on function public.admin_utilizadores2() from public;
grant execute on function public.admin_utilizadores2() to authenticated;

-- Definições iniciais (podem ser mudadas no painel)
insert into public.config_site (chave, valor) values
  ('manutencao', '{"ativo": false, "mensagem": "Estamos a fazer melhorias. Voltamos já."}'),
  ('pagamentos_visiveis', 'false')
on conflict (chave) do nothing;

-- OPCIONAL, mais seguro (só depois de ativares o 2.º fator no painel): exigir 2.º fator para ser administrador.
-- create or replace function public.is_admin() returns boolean
-- language sql security definer set search_path = public stable as $$
--   select exists (select 1 from public.profiles where id = auth.uid() and papel = 'admin') and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
-- $$;
