-- Notas de Ouro: funções da administração. Correr uma vez no SQL Editor.

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and papel = 'admin')
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create or replace function public.admin_resumo() returns jsonb
language plpgsql security definer set search_path = public stable as $$
begin
  if not public.is_mod() then raise exception 'sem permissão'; end if;
  return jsonb_build_object(
    'utilizadores', (select count(*) from public.profiles),
    'novos7', (select count(*) from public.profiles where criado > now() - interval '7 days'),
    'topicos', (select count(*) from public.topicos),
    'respostas', (select count(*) from public.respostas),
    'composicoes', (select count(*) from public.composicoes),
    'publicas', (select count(*) from public.composicoes where publica),
    'denuncias', (select count(*) from public.denuncias where not tratada),
    'ocultos', (select count(*) from public.topicos where oculto) + (select count(*) from public.respostas where oculto)
  );
end $$;
revoke all on function public.admin_resumo() from public;
grant execute on function public.admin_resumo() to authenticated;

create or replace function public.admin_utilizadores()
returns table (id uuid, nome text, email text, instrumento text, papel text, criado timestamptz, ultimo_acesso timestamptz)
language plpgsql security definer set search_path = public stable as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  return query
    select p.id, p.nome, u.email::text, p.instrumento, p.papel, p.criado, u.last_sign_in_at
    from public.profiles p join auth.users u on u.id = p.id
    order by p.criado desc;
end $$;
revoke all on function public.admin_utilizadores() from public;
grant execute on function public.admin_utilizadores() to authenticated;

create or replace function public.definir_papel(alvo uuid, novo text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'sem permissão'; end if;
  if novo not in ('membro','moderador','admin') then raise exception 'papel inválido'; end if;
  if alvo = auth.uid() then raise exception 'não podes alterar o teu próprio papel'; end if;
  update public.profiles set papel = novo where id = alvo;
end $$;
revoke all on function public.definir_papel(uuid, text) from public;
grant execute on function public.definir_papel(uuid, text) to authenticated;
