-- LEGADO: este SQL pertence à versão anterior que guardava dados no Supabase.
-- A base de dados principal atual é Neon; usa neon/schema.sql na nova instalação.

-- supabase/migracao-configuracoes.sql
-- Roda depois do migracao-contas-pedidos.sql.
-- Cria a tabela de configurações do negócio (sinal e promoções), editável
-- pelo admin sem precisar mexer em código.

create table if not exists configuracoes (
  id int primary key default 1,
  percentual_sinal numeric not null default 0.5 check (percentual_sinal > 0 and percentual_sinal <= 1),
  promocoes_ativas boolean not null default true,
  atualizado_em timestamptz not null default now(),
  constraint linha_unica check (id = 1)
);

insert into configuracoes (id, percentual_sinal, promocoes_ativas)
values (1, 0.5, true)
on conflict (id) do nothing;

alter table configuracoes enable row level security;

create policy "Qualquer um pode ler configurações" on configuracoes for select using (true);
create policy "Só admin edita configurações" on configuracoes for update to authenticated using (is_admin());
