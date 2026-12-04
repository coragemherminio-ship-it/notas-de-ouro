-- Saxovyon: turmas, tarefas e entregas de gravações (só professores aprovados criam turmas).
-- Correr UMA vez no Supabase: SQL Editor > New query > colar tudo > Run.
-- Privado: o aluno vê só as suas entregas; o professor vê as entregas das suas turmas; ninguém mais.

create table if not exists public.turmas (
  id uuid primary key default gen_random_uuid(),
  professor uuid not null references auth.users(id) on delete cascade,
  nome text not null check (char_length(nome) between 2 and 80),
  codigo text not null unique default upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6)),
  criado timestamptz not null default now()
);
create table if not exists public.turma_alunos (
  turma uuid not null references public.turmas(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  entrou timestamptz not null default now(),
  primary key (turma, aluno)
);
create table if not exists public.tarefas (
  id uuid primary key default gen_random_uuid(),
  turma uuid not null references public.turmas(id) on delete cascade,
  titulo text not null check (char_length(titulo) between 2 and 120),
  descricao text check (char_length(descricao) <= 2000),
  prazo date,
  criado timestamptz not null default now()
);
create table if not exists public.entregas (
  id uuid primary key default gen_random_uuid(),
  tarefa uuid not null references public.tarefas(id) on delete cascade,
  aluno uuid not null references auth.users(id) on delete cascade,
  ficheiro text not null,
  mime text,
  duracao integer,
  tamanho bigint not null default 0,
  comentario text check (char_length(comentario) <= 2000),
  criado timestamptz not null default now()
);
create index if not exists entregas_tarefa_idx on public.entregas (tarefa, aluno);

-- Funções auxiliares (evitam recursão nas regras)
create or replace function public.sou_professor_da(t uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.turmas where id = t and professor = auth.uid()) $$;
create or replace function public.sou_aluno_da(t uuid) returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.turma_alunos where turma = t and aluno = auth.uid()) $$;
create or replace function public.turma_da_tarefa(x uuid) returns uuid language sql security definer stable set search_path = public as
$$ select turma from public.tarefas where id = x $$;
create or replace function public.sou_professor_aprovado() returns boolean language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.professores where user_id = auth.uid() and estado = 'aprovado') $$;

-- Entrar numa turma com o código
create or replace function public.entrar_turma(c text) returns uuid language plpgsql security definer set search_path = public as $$
declare t uuid;
begin
  select id into t from public.turmas where codigo = upper(trim(c));
  if t is null then raise exception 'Código não encontrado'; end if;
  insert into public.turma_alunos (turma, aluno) values (t, auth.uid()) on conflict do nothing;
  return t;
end $$;
grant execute on function public.entrar_turma(text) to authenticated;

alter table public.turmas enable row level security;
alter table public.turma_alunos enable row level security;
alter table public.tarefas enable row level security;
alter table public.entregas enable row level security;

drop policy if exists "turmas: ver" on public.turmas;
drop policy if exists "turmas: criar" on public.turmas;
drop policy if exists "turmas: alterar" on public.turmas;
drop policy if exists "turmas: apagar" on public.turmas;
create policy "turmas: ver" on public.turmas for select to authenticated using (professor = auth.uid() or public.sou_aluno_da(id));
create policy "turmas: criar" on public.turmas for insert to authenticated with check (professor = auth.uid() and public.sou_professor_aprovado());
create policy "turmas: alterar" on public.turmas for update to authenticated using (professor = auth.uid()) with check (professor = auth.uid());
create policy "turmas: apagar" on public.turmas for delete to authenticated using (professor = auth.uid());

drop policy if exists "alunos: ver" on public.turma_alunos;
drop policy if exists "alunos: sair ou remover" on public.turma_alunos;
create policy "alunos: ver" on public.turma_alunos for select to authenticated using (aluno = auth.uid() or public.sou_professor_da(turma));
create policy "alunos: sair ou remover" on public.turma_alunos for delete to authenticated using (aluno = auth.uid() or public.sou_professor_da(turma));

drop policy if exists "tarefas: ver" on public.tarefas;
drop policy if exists "tarefas: criar" on public.tarefas;
drop policy if exists "tarefas: alterar" on public.tarefas;
drop policy if exists "tarefas: apagar" on public.tarefas;
create policy "tarefas: ver" on public.tarefas for select to authenticated using (public.sou_professor_da(turma) or public.sou_aluno_da(turma));
create policy "tarefas: criar" on public.tarefas for insert to authenticated with check (public.sou_professor_da(turma));
create policy "tarefas: alterar" on public.tarefas for update to authenticated using (public.sou_professor_da(turma)) with check (public.sou_professor_da(turma));
create policy "tarefas: apagar" on public.tarefas for delete to authenticated using (public.sou_professor_da(turma));

drop policy if exists "entregas: ver" on public.entregas;
drop policy if exists "entregas: criar" on public.entregas;
drop policy if exists "entregas: comentar" on public.entregas;
drop policy if exists "entregas: apagar" on public.entregas;
create policy "entregas: ver" on public.entregas for select to authenticated using (aluno = auth.uid() or public.sou_professor_da(public.turma_da_tarefa(tarefa)));
create policy "entregas: criar" on public.entregas for insert to authenticated with check (aluno = auth.uid() and public.sou_aluno_da(public.turma_da_tarefa(tarefa)));
create policy "entregas: comentar" on public.entregas for update to authenticated using (public.sou_professor_da(public.turma_da_tarefa(tarefa))) with check (public.sou_professor_da(public.turma_da_tarefa(tarefa)));
create policy "entregas: apagar" on public.entregas for delete to authenticated using (aluno = auth.uid());
grant select, insert, update, delete on public.turmas, public.turma_alunos, public.tarefas, public.entregas to authenticated;

-- Nomes dos alunos: o professor pode ver o nome de quem está nas suas turmas
create or replace function public.alunos_da_turma(t uuid) returns table (aluno uuid, nome text, entrou timestamptz)
language sql security definer stable set search_path = public as
$$ select a.aluno, p.nome, a.entrou from public.turma_alunos a left join public.profiles p on p.id = a.aluno where a.turma = t and public.sou_professor_da(t) order by p.nome $$;
grant execute on function public.alunos_da_turma(uuid) to authenticated;

-- Ficheiros das entregas: bucket privado
insert into storage.buckets (id, name, public) values ('entregas', 'entregas', false) on conflict (id) do nothing;
drop policy if exists "entregas-f: enviar" on storage.objects;
drop policy if exists "entregas-f: ver" on storage.objects;
drop policy if exists "entregas-f: apagar" on storage.objects;
create policy "entregas-f: enviar" on storage.objects for insert to authenticated with check (bucket_id = 'entregas' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "entregas-f: ver" on storage.objects for select to authenticated using (bucket_id = 'entregas' and (
  (storage.foldername(name))[1] = auth.uid()::text
  or exists (select 1 from public.entregas e where e.ficheiro = storage.objects.name and public.sou_professor_da(public.turma_da_tarefa(e.tarefa)))));
create policy "entregas-f: apagar" on storage.objects for delete to authenticated using (bucket_id = 'entregas' and (storage.foldername(name))[1] = auth.uid()::text);
