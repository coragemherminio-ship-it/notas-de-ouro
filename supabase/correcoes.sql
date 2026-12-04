delete from public.pedidos_aulas a using public.pedidos_aulas b where a.plano is null and b.plano is null and a.professor = b.professor and a.aluno = b.aluno and a.estado = 'pendente' and b.estado = 'pendente' and a.ctid < b.ctid;
create unique index if not exists pedidos_aulas_pendente_sem_plano on public.pedidos_aulas (professor, aluno) where plano is null and estado = 'pendente';
