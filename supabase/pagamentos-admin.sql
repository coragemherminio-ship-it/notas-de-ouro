create table if not exists public.prof_pagamentos (
professor uuid primary key references auth.users(id) on delete cascade,
mbway text check (char_length(mbway) <= 30),
iban text check (char_length(iban) <= 40),
paypal text check (char_length(paypal) <= 120),
outros text check (char_length(outros) <= 200),
nota text check (char_length(nota) <= 300),
atualizado timestamptz not null default now()
);
alter table public.prof_pagamentos enable row level security;
drop policy if exists "pagprof: dono" on public.prof_pagamentos;
drop policy if exists "pagprof: aluno aceite" on public.prof_pagamentos;
create policy "pagprof: dono" on public.prof_pagamentos for all to authenticated using (professor = auth.uid()) with check (professor = auth.uid());
create policy "pagprof: aluno aceite" on public.prof_pagamentos for select to authenticated using (exists (select 1 from public.pedidos_aulas p where p.professor = prof_pagamentos.professor and p.aluno = auth.uid() and p.estado = 'aceite'));
grant select, insert, update, delete on public.prof_pagamentos to authenticated;
create or replace function public.remover_professor(u uuid) returns void language plpgsql security definer set search_path = public as $$
begin
if not public.is_admin() then raise exception 'sem permissão'; end if;
delete from public.avaliacoes_prof where professor = u;
delete from public.horarios_aulas where professor = u;
delete from public.pedidos_aulas where professor = u;
delete from public.planos_aulas where professor = u;
delete from public.prof_pagamentos where professor = u;
delete from public.prof_selos where professor = u;
delete from public.prof_verificacoes where professor = u;
delete from public.professores where user_id = u;
end $$;
grant execute on function public.remover_professor(uuid) to authenticated;
