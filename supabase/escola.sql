-- Saxovyon: escola (planos, pedidos de aulas, horários e avaliações). Correr UMA vez no SQL Editor.
-- Depende de professores.sql e turmas.sql (já corridos). Os pagamentos ficam entre professor e aluno, fora do site.

create table if not exists public.planos (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 2 and 80),
  descricao text check (char_length(descricao) <= 600),
  aulas integer not null default 1 check (aulas between 1 and 100),
  duracao_min integer not null default 45 check (duracao_min between 10 and 240),
  preco_info text check (char_length(preco_info) <= 120),
  ativo boolean not null default true,
  criado timestamptz not null default now()
);
create table if not exists public.pedidos (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  plano uuid references public.planos(id) on delete set null,
  mensagem text check (char_length(mensagem) <= 800),
  estado text not null default 'pendente' check (estado in ('pendente','aceite','recusado','cancelado')),
  criado timestamptz not null default now(),
  unique (professor, aluno, plano)
);
create table if not exists public.horarios (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  inicio timestamptz not null,
  duracao_min integer not null default 45 check (duracao_min between 10 and 240),
  reservado_por uuid references auth.users(id) on delete set null,
  criado timestamptz not null default now()
);
create index if not exists horarios_prof_idx on public.horarios (professor, inicio);
create table if not exists public.avaliacoes (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  estrelas integer not null check (estrelas between 1 and 5),
  comentario text check (char_length(comentario) <= 600),
  criado timestamptz not null default now(),
  unique (professor, aluno)
);

alter table public.planos enable row level security;
alter table public.pedidos enable row level security;
alter table public.horarios enable row level security;
alter table public.avaliacoes enable row level security;

create or replace function public.prof_aprovado(u uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.professores where user_id = u and estado = 'aprovado') $$;
create or replace function public.tive_aceite(p uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.pedidos where professor = p and aluno = auth.uid() and estado = 'aceite') $$;

drop policy if exists "planos: ver" on public.planos; drop policy if exists "planos: gerir" on public.planos;
create policy "planos: ver" on public.planos for select to authenticated using (ativo or professor = auth.uid());
create policy "planos: gerir" on public.planos for all to authenticated using (professor = auth.uid()) with check (professor = auth.uid() and public.prof_aprovado(auth.uid()));

drop policy if exists "pedidos: ver" on public.pedidos; drop policy if exists "pedidos: criar" on public.pedidos; drop policy if exists "pedidos: cancelar" on public.pedidos;
create policy "pedidos: ver" on public.pedidos for select to authenticated using (aluno = auth.uid() or professor = auth.uid());
create policy "pedidos: criar" on public.pedidos for insert to authenticated with check (aluno = auth.uid() and estado = 'pendente' and aluno <> professor and public.prof_aprovado(professor));
create policy "pedidos: cancelar" on public.pedidos for update to authenticated using (aluno = auth.uid()) with check (aluno = auth.uid() and estado = 'cancelado');

-- O professor aceita ou recusa; ao aceitar pode pôr o aluno numa turma sua
create or replace function public.responder_pedido(p uuid, aceitar boolean, t uuid default null) returns void language plpgsql security definer set search_path = public as $$
declare r public.pedidos;
begin
  select * into r from public.pedidos where id = p and professor = auth.uid() and estado = 'pendente';
  if r.id is null then raise exception 'Pedido não encontrado'; end if;
  update public.pedidos set estado = case when aceitar then 'aceite' else 'recusado' end where id = p;
  if aceitar and t is not null and exists (select 1 from public.turmas where id = t and professor = auth.uid()) then
    insert into public.turma_alunos (turma, aluno) values (t, r.aluno) on conflict do nothing;
  end if;
end $$;
grant execute on function public.responder_pedido(uuid, boolean, uuid) to authenticated;

drop policy if exists "horarios: ver" on public.horarios; drop policy if exists "horarios: gerir" on public.horarios;
create policy "horarios: ver" on public.horarios for select to authenticated using (reservado_por is null or reservado_por = auth.uid() or professor = auth.uid());
create policy "horarios: gerir" on public.horarios for all to authenticated using (professor = auth.uid()) with check (professor = auth.uid() and public.prof_aprovado(auth.uid()));
create or replace function public.reservar_horario(h uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  update public.horarios set reservado_por = auth.uid() where id = h and reservado_por is null and professor <> auth.uid() and inicio > now() and public.prof_aprovado(professor);
  if not found then raise exception 'Horário já não está livre'; end if;
end $$;
create or replace function public.libertar_horario(h uuid) returns void language plpgsql security definer set search_path = public as $$
begin update public.horarios set reservado_por = null where id = h and (reservado_por = auth.uid() or professor = auth.uid()); end $$;
grant execute on function public.reservar_horario(uuid) to authenticated;
grant execute on function public.libertar_horario(uuid) to authenticated;

drop policy if exists "aval: ver" on public.avaliacoes; drop policy if exists "aval: criar" on public.avaliacoes; drop policy if exists "aval: apagar" on public.avaliacoes;
create policy "aval: ver" on public.avaliacoes for select to authenticated using (true);
create policy "aval: criar" on public.avaliacoes for insert to authenticated with check (aluno = auth.uid() and public.tive_aceite(professor));
create policy "aval: apagar" on public.avaliacoes for delete to authenticated using (aluno = auth.uid());
grant select, insert, update, delete on public.planos, public.pedidos, public.horarios, public.avaliacoes to authenticated;
