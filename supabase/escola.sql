-- Saxovyon: escola (planos, pedidos de aulas, horários e avaliações). Correr UMA vez no SQL Editor.
-- Depende de professores.sql e turmas.sql (já corridos). Os pagamentos ficam entre professor e aluno, fora do site.

create table if not exists public.planos_aulas (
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
create table if not exists public.pedidos_aulas (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  plano uuid references public.planos_aulas(id) on delete set null,
  mensagem text check (char_length(mensagem) <= 800),
  estado text not null default 'pendente' check (estado in ('pendente','aceite','recusado','cancelado')),
  criado timestamptz not null default now(),
  unique (professor, aluno, plano)
);
create table if not exists public.horarios_aulas (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  inicio timestamptz not null,
  duracao_min integer not null default 45 check (duracao_min between 10 and 240),
  reservado_por uuid references auth.users(id) on delete set null,
  criado timestamptz not null default now()
);
create index if not exists horarios_aulas_prof_idx on public.horarios_aulas (professor, inicio);
create table if not exists public.avaliacoes_prof (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  estrelas integer not null check (estrelas between 1 and 5),
  comentario text check (char_length(comentario) <= 600),
  criado timestamptz not null default now(),
  unique (professor, aluno)
);

alter table public.planos_aulas enable row level security;
alter table public.pedidos_aulas enable row level security;
alter table public.horarios_aulas enable row level security;
alter table public.avaliacoes_prof enable row level security;

create or replace function public.prof_aprovado(u uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.professores where user_id = u and estado = 'aprovado') $$;
create or replace function public.tive_aceite(p uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.pedidos_aulas where professor = p and aluno = auth.uid() and estado = 'aceite') $$;

drop policy if exists "planos aulas: ver" on public.planos_aulas; drop policy if exists "planos aulas: gerir" on public.planos_aulas;
create policy "planos aulas: ver" on public.planos_aulas for select to authenticated using (ativo or professor = auth.uid());
create policy "planos aulas: gerir" on public.planos_aulas for all to authenticated using (professor = auth.uid()) with check (professor = auth.uid() and public.prof_aprovado(auth.uid()));

drop policy if exists "pedidos aulas: ver" on public.pedidos_aulas; drop policy if exists "pedidos aulas: criar" on public.pedidos_aulas; drop policy if exists "pedidos aulas: cancelar" on public.pedidos_aulas;
create policy "pedidos aulas: ver" on public.pedidos_aulas for select to authenticated using (aluno = auth.uid() or professor = auth.uid());
create policy "pedidos aulas: criar" on public.pedidos_aulas for insert to authenticated with check (aluno = auth.uid() and estado = 'pendente' and aluno <> professor and public.prof_aprovado(professor));
create policy "pedidos aulas: cancelar" on public.pedidos_aulas for update to authenticated using (aluno = auth.uid()) with check (aluno = auth.uid() and estado = 'cancelado');

-- O professor aceita ou recusa; ao aceitar pode pôr o aluno numa turma sua
create or replace function public.responder_pedido(p uuid, aceitar boolean, t uuid default null) returns void language plpgsql security definer set search_path = public as $$
declare r public.pedidos_aulas;
begin
  select * into r from public.pedidos_aulas where id = p and professor = auth.uid() and estado = 'pendente';
  if r.id is null then raise exception 'Pedido não encontrado'; end if;
  update public.pedidos_aulas set estado = case when aceitar then 'aceite' else 'recusado' end where id = p;
  if aceitar and t is not null and exists (select 1 from public.turmas where id = t and professor = auth.uid()) then
    insert into public.turma_alunos (turma, aluno) values (t, r.aluno) on conflict do nothing;
  end if;
end $$;
grant execute on function public.responder_pedido(uuid, boolean, uuid) to authenticated;

drop policy if exists "horarios aulas: ver" on public.horarios_aulas; drop policy if exists "horarios aulas: gerir" on public.horarios_aulas;
create policy "horarios aulas: ver" on public.horarios_aulas for select to authenticated using (reservado_por is null or reservado_por = auth.uid() or professor = auth.uid());
create policy "horarios aulas: gerir" on public.horarios_aulas for all to authenticated using (professor = auth.uid()) with check (professor = auth.uid() and public.prof_aprovado(auth.uid()));
create or replace function public.reservar_horario(h uuid) returns void language plpgsql security definer set search_path = public as $$
begin
  update public.horarios_aulas set reservado_por = auth.uid() where id = h and reservado_por is null and professor <> auth.uid() and inicio > now() and public.prof_aprovado(professor);
  if not found then raise exception 'Horário já não está livre'; end if;
end $$;
create or replace function public.libertar_horario(h uuid) returns void language plpgsql security definer set search_path = public as $$
begin update public.horarios_aulas set reservado_por = null where id = h and (reservado_por = auth.uid() or professor = auth.uid()); end $$;
grant execute on function public.reservar_horario(uuid) to authenticated;
grant execute on function public.libertar_horario(uuid) to authenticated;

drop policy if exists "aval prof: ver" on public.avaliacoes_prof; drop policy if exists "aval prof: criar" on public.avaliacoes_prof; drop policy if exists "aval prof: apagar" on public.avaliacoes_prof;
create policy "aval prof: ver" on public.avaliacoes_prof for select to authenticated using (true);
create policy "aval prof: criar" on public.avaliacoes_prof for insert to authenticated with check (aluno = auth.uid() and public.tive_aceite(professor));
create policy "aval prof: apagar" on public.avaliacoes_prof for delete to authenticated using (aluno = auth.uid());
grant select, insert, update, delete on public.planos_aulas, public.pedidos_aulas, public.horarios_aulas, public.avaliacoes_prof to authenticated;
