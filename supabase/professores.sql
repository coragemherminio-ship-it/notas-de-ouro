-- Notas de Ouro: zona de professores + limite diário do assistente IA.
-- Correr UMA vez no SQL Editor (depois de schema.sql, admin.sql e admin2.sql). Pode ser repetido sem estragar nada.

create table if not exists public.professores (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  apresentacao text not null check (char_length(apresentacao) between 20 and 1200),
  instrumentos text[] not null default '{}',
  niveis text[] not null default '{}',                 -- iniciante, intermedio, avancado
  modalidade text[] not null default '{}',             -- online, presencial
  cidade text check (cidade is null or char_length(cidade) <= 80),
  experiencia text check (experiencia is null or char_length(experiencia) <= 600),
  idiomas text not null default 'Português' check (char_length(idiomas) <= 100),
  preco_info text check (preco_info is null or char_length(preco_info) <= 120),   -- texto livre: "30 €/hora", "1.ª aula grátis"
  contacto text not null check (char_length(contacto) between 3 and 200),         -- email, telefone ou ligação (só visto por membros com sessão)
  estado text not null default 'pendente' check (estado in ('pendente','aprovado','recusado','suspenso')),
  motivo text,
  criado timestamptz not null default now(),
  atualizado timestamptz not null default now()
);
alter table public.professores enable row level security;

drop policy if exists "prof ver" on public.professores;
create policy "prof ver" on public.professores for select to authenticated using (estado = 'aprovado' or user_id = auth.uid() or public.is_mod());
drop policy if exists "prof criar" on public.professores;
create policy "prof criar" on public.professores for insert to authenticated with check (user_id = auth.uid() and estado = 'pendente' and not public.suspenso());
drop policy if exists "prof editar" on public.professores;
create policy "prof editar" on public.professores for update to authenticated using (user_id = auth.uid() or public.is_mod()) with check (user_id = auth.uid() or public.is_mod());
drop policy if exists "prof apagar" on public.professores;
create policy "prof apagar" on public.professores for delete to authenticated using (user_id = auth.uid() or public.is_mod());
grant select, insert, update, delete on public.professores to authenticated;

-- Um professor só pode mexer no texto; o estado só muda por moderadores/admin. Qualquer edição de um professor aprovado volta a rever.
create or replace function public.professores_guarda() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.atualizado := now();
  if not public.is_mod() then
    if tg_op = 'UPDATE' then
      new.estado := case when old.estado = 'suspenso' then 'suspenso' else 'pendente' end;
      new.motivo := old.motivo;
    else
      new.estado := 'pendente';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists professores_guarda on public.professores;
create trigger professores_guarda before insert or update on public.professores for each row execute function public.professores_guarda();

-- Uso diário do assistente de IA (a função do servidor regista aqui)
create table if not exists public.ia_uso (
  user_id uuid not null references auth.users(id) on delete cascade,
  dia date not null default current_date,
  n integer not null default 0,
  primary key (user_id, dia)
);
alter table public.ia_uso enable row level security;
drop policy if exists "ia uso meu" on public.ia_uso;
create policy "ia uso meu" on public.ia_uso for select to authenticated using (user_id = auth.uid() or public.is_admin());
grant select on public.ia_uso to authenticated;

insert into public.config_site (chave, valor) values ('ia_limite_dia', '30'), ('ia_ativo', 'true') on conflict (chave) do nothing;
