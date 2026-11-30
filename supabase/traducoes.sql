-- Tradução automática do site: guarda cada texto traduzido uma só vez, para todos os visitantes.
create table if not exists public.traducoes (
  lang text not null,
  h text not null,
  pt text not null,
  tr text not null,
  criado timestamptz not null default now(),
  primary key (lang, h)
);
alter table public.traducoes enable row level security;
