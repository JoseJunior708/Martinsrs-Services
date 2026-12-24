-- LEGADO: este SQL pertence à versão anterior que guardava dados no Supabase.
-- A base de dados principal atual é Neon; usa neon/schema.sql na nova instalação.

-- supabase/migracao-contas-pedidos.sql
-- Roda depois do schema.sql.

create or replace function is_admin() returns boolean as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$ language sql stable;

drop policy if exists "Só autenticados podem inserir produtos" on produtos;
drop policy if exists "Só autenticados podem editar produtos" on produtos;
drop policy if exists "Só autenticados podem apagar produtos" on produtos;
drop policy if exists "Só autenticados podem inserir categorias" on categorias;
drop policy if exists "Só autenticados podem editar categorias" on categorias;
drop policy if exists "Só admin pode inserir produtos" on produtos;
drop policy if exists "Só admin pode editar produtos" on produtos;
drop policy if exists "Só admin pode apagar produtos" on produtos;
drop policy if exists "Só admin pode inserir categorias" on categorias;
drop policy if exists "Só admin pode editar categorias" on categorias;

create policy "Só admin pode inserir produtos" on produtos for insert to authenticated with check (is_admin());
create policy "Só admin pode editar produtos" on produtos for update to authenticated using (is_admin());
create policy "Só admin pode apagar produtos" on produtos for delete to authenticated using (is_admin());
create policy "Só admin pode inserir categorias" on categorias for insert to authenticated with check (is_admin());
create policy "Só admin pode editar categorias" on categorias for update to authenticated using (is_admin());
create policy "Só admin pode apagar categorias" on categorias for delete to authenticated using (is_admin());

create table if not exists perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text,
  telefone text,
  criado_em timestamptz not null default now()
);

alter table perfis enable row level security;

drop policy if exists "Cliente vê o próprio perfil" on perfis;
drop policy if exists "Cliente edita o próprio perfil" on perfis;
drop policy if exists "Cliente cria o próprio perfil" on perfis;

create policy "Cliente vê o próprio perfil" on perfis for select to authenticated using (auth.uid() = id);
create policy "Cliente edita o próprio perfil" on perfis for update to authenticated using (auth.uid() = id);
create policy "Cliente cria o próprio perfil" on perfis for insert to authenticated with check (auth.uid() = id);

create or replace function criar_perfil_novo_usuario() returns trigger as $$
begin
  insert into perfis (id, nome, telefone)
  values (new.id, new.raw_user_meta_data ->> 'nome', new.raw_user_meta_data ->> 'telefone')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario after insert on auth.users for each row execute function criar_perfil_novo_usuario();

create table if not exists cupons (
  codigo text primary key,
  tipo text not null check (tipo in ('percentual', 'fixo')),
  valor numeric not null check (valor > 0),
  ativo boolean not null default true,
  validade date,
  usos_maximos int,
  usos_atuais int not null default 0,
  criado_em timestamptz not null default now()
);

alter table cupons enable row level security;

drop policy if exists "Qualquer um pode ler cupons ativos" on cupons;
drop policy if exists "Admin lê todos os cupons" on cupons;
drop policy if exists "Só admin gerencia cupons" on cupons;

create policy "Qualquer um pode ler cupons ativos" on cupons for select using (ativo = true);
create policy "Admin lê todos os cupons" on cupons for select to authenticated using (is_admin());
create policy "Só admin gerencia cupons" on cupons for all to authenticated using (is_admin()) with check (is_admin());

create table if not exists pedidos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid references auth.users(id) on delete set null,
  nome_contato text not null,
  telefone_contato text not null,
  subtotal numeric not null check (subtotal >= 0),
  desconto numeric not null default 0,
  valor_sinal numeric not null,
  cupom_codigo text references cupons(codigo),
  status text not null default 'pendente' check (status in ('pendente', 'confirmado', 'entregue', 'cancelado')),
  criado_em timestamptz not null default now()
);

alter table pedidos enable row level security;

drop policy if exists "Qualquer um pode criar pedido" on pedidos;
drop policy if exists "Cliente vê os próprios pedidos" on pedidos;
drop policy if exists "Admin vê todos os pedidos" on pedidos;
drop policy if exists "Só admin atualiza status do pedido" on pedidos;

create policy "Qualquer um pode criar pedido" on pedidos for insert with check (true);
create policy "Cliente vê os próprios pedidos" on pedidos for select to authenticated using (cliente_id = auth.uid());
create policy "Admin vê todos os pedidos" on pedidos for select to authenticated using (is_admin());
create policy "Só admin atualiza status do pedido" on pedidos for update to authenticated using (is_admin());

create table if not exists itens_pedido (
  id bigint generated always as identity primary key,
  pedido_id uuid not null references pedidos(id) on delete cascade,
  produto_id uuid references produtos(id) on delete set null,
  nome text not null,
  preco numeric not null,
  quantidade int not null check (quantidade > 0)
);

alter table itens_pedido enable row level security;

drop policy if exists "Qualquer um pode criar item de pedido" on itens_pedido;
drop policy if exists "Cliente vê itens dos próprios pedidos" on itens_pedido;
drop policy if exists "Admin vê todos os itens de pedido" on itens_pedido;

create policy "Qualquer um pode criar item de pedido" on itens_pedido for insert with check (true);
create policy "Cliente vê itens dos próprios pedidos" on itens_pedido for select to authenticated
  using (pedido_id in (select id from pedidos where cliente_id = auth.uid()));
create policy "Admin vê todos os itens de pedido" on itens_pedido for select to authenticated using (is_admin());

create table if not exists favoritos (
  cliente_id uuid not null references auth.users(id) on delete cascade,
  produto_id uuid not null references produtos(id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (cliente_id, produto_id)
);

alter table favoritos enable row level security;

drop policy if exists "Cliente gerencia os próprios favoritos" on favoritos;
create policy "Cliente gerencia os próprios favoritos" on favoritos for all to authenticated
  using (cliente_id = auth.uid()) with check (cliente_id = auth.uid());
