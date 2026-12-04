create table if not exists public.prof_verificacoes (
id uuid primary key default gen_random_uuid(),
professor uuid not null references auth.users(id) on delete cascade,
instrumento text not null check (char_length(instrumento) between 2 and 40),
tipo_documento text not null check (tipo_documento in ('diploma','certificado','exame','declaracao','contrato')),
ficheiro text,
nome_ficheiro text,
consentimento boolean not null default false check (consentimento),
estado text not null default 'pendente' check (estado in ('pendente','verificado','recusado','revogado')),
motivo text check (char_length(motivo) <= 500),
verificado_por uuid references auth.users(id) on delete set null,
verificado_em timestamptz,
apagar_em timestamptz,
criado timestamptz not null default now()
);
create index if not exists prof_verif_prof_idx on public.prof_verificacoes (professor, criado desc);
create table if not exists public.prof_selos (
professor uuid not null references auth.users(id) on delete cascade,
instrumento text not null,
nivel text not null default 'avancado' check (nivel = 'avancado'),
verificado_em timestamptz not null default now(),
primary key (professor, instrumento, nivel)
);
alter table public.prof_verificacoes enable row level security;
alter table public.prof_selos enable row level security;
drop policy if exists "verif: ver" on public.prof_verificacoes;
drop policy if exists "verif: pedir" on public.prof_verificacoes;
drop policy if exists "verif: retirar" on public.prof_verificacoes;
drop policy if exists "verif: admin altera" on public.prof_verificacoes;
create policy "verif: ver" on public.prof_verificacoes for select to authenticated using (professor = auth.uid() or public.is_admin());
create policy "verif: pedir" on public.prof_verificacoes for insert to authenticated with check (professor = auth.uid() and estado = 'pendente' and consentimento);
create policy "verif: retirar" on public.prof_verificacoes for delete to authenticated using (professor = auth.uid() and estado = 'pendente');
create policy "verif: admin altera" on public.prof_verificacoes for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "selos: ver" on public.prof_selos;
create policy "selos: ver" on public.prof_selos for select to authenticated using (true);
grant select, insert, update, delete on public.prof_verificacoes to authenticated;
grant select on public.prof_selos to authenticated;
create or replace function public.decidir_verificacao(v uuid, aprovar boolean, mot text default null) returns void language plpgsql security definer set search_path = public as $$
declare r public.prof_verificacoes;
begin
if not public.is_admin() then raise exception 'sem permissão'; end if;
select * into r from public.prof_verificacoes where id = v and estado = 'pendente';
if r.id is null then raise exception 'Pedido não encontrado'; end if;
update public.prof_verificacoes set estado = case when aprovar then 'verificado' else 'recusado' end, motivo = mot, verificado_por = auth.uid(), verificado_em = now(), apagar_em = now() + interval '30 days' where id = v;
if aprovar then insert into public.prof_selos (professor, instrumento) values (r.professor, r.instrumento) on conflict do nothing; end if;
end $$;
create or replace function public.revogar_selo(prof uuid, instr text, mot text default null) returns void language plpgsql security definer set search_path = public as $$
begin
if not public.is_admin() then raise exception 'sem permissão'; end if;
delete from public.prof_selos where professor = prof and instrumento = instr;
update public.prof_verificacoes set estado = 'revogado', motivo = mot where professor = prof and instrumento = instr and estado = 'verificado';
if not exists (select 1 from public.prof_selos where professor = prof) then update public.professores set niveis = array_remove(niveis, 'avancado') where user_id = prof; end if;
end $$;
grant execute on function public.decidir_verificacao(uuid, boolean, text) to authenticated;
grant execute on function public.revogar_selo(uuid, text, text) to authenticated;
create or replace function public.professores_nivel_avancado() returns trigger language plpgsql security definer set search_path = public as $$
begin
if 'avancado' = any(new.niveis) and not exists (select 1 from public.prof_selos where professor = new.user_id) then new.niveis := array_remove(new.niveis, 'avancado'); end if;
return new;
end $$;
drop trigger if exists professores_nivel_avancado on public.professores;
create trigger professores_nivel_avancado before insert or update on public.professores for each row execute function public.professores_nivel_avancado();
insert into storage.buckets (id, name, public, file_size_limit) values ('diplomas', 'diplomas', false, 10485760) on conflict (id) do nothing;
drop policy if exists "diplomas-f: enviar" on storage.objects;
drop policy if exists "diplomas-f: ver" on storage.objects;
drop policy if exists "diplomas-f: apagar" on storage.objects;
create policy "diplomas-f: enviar" on storage.objects for insert to authenticated with check (bucket_id = 'diplomas' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "diplomas-f: ver" on storage.objects for select to authenticated using (bucket_id = 'diplomas' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
create policy "diplomas-f: apagar" on storage.objects for delete to authenticated using (bucket_id = 'diplomas' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
