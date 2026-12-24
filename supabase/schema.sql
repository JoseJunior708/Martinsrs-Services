-- LEGADO: este SQL pertence à versão anterior que guardava dados no Supabase.
-- A base de dados principal atual é Neon; usa neon/schema.sql na nova instalação.

-- supabase/schema.sql
-- Roda isto primeiro, inteiro, no SQL Editor do Supabase.

create table if not exists categorias (
  id text primary key,
  titulo text not null,
  descricao text,
  categoria_pai_id text references categorias(id) on delete set null
);

create table if not exists produtos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  preco numeric not null check (preco >= 0),
  categoria_id text references categorias(id) on delete set null,
  imagem_principal text,
  imagem_hover text,
  em_estoque boolean not null default true,
  descricao text,
  criado_em timestamptz not null default now()
);

alter table categorias enable row level security;
alter table produtos enable row level security;

create policy "Qualquer um pode ler categorias" on categorias for select using (true);
create policy "Qualquer um pode ler produtos" on produtos for select using (true);

create table if not exists tentativas_login (
  id bigint generated always as identity primary key,
  email text not null,
  criado_em timestamptz not null default now()
);

alter table tentativas_login enable row level security;

create policy "Qualquer um pode registrar tentativa de login"
  on tentativas_login for insert to anon with check (true);
create policy "Qualquer um pode consultar tentativas"
  on tentativas_login for select to anon using (true);

create or replace function limpar_tentativas_antigas() returns trigger as $$
begin
  delete from tentativas_login where criado_em < now() - interval '1 hour';
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists trigger_limpar_tentativas on tentativas_login;
create trigger trigger_limpar_tentativas
  after insert on tentativas_login
  execute function limpar_tentativas_antigas();

-- Categorias de exemplo, incluindo subcategorias de Moda
insert into categorias (id, titulo, descricao, categoria_pai_id) values
  ('eletronica', 'Eletrónica', 'Telemóveis, computadores e acessórios', null),
  ('casa', 'Casa & Cozinha', 'Utensílios e eletrodomésticos', null),
  ('moda', 'Moda', 'Roupa, calçado e acessórios', null),
  ('construcao', 'Construção & Ferramentas', 'Material de construção e ferramentas', null),
  ('moda-sapatilhas', 'Sapatilhas', null, 'moda'),
  ('moda-calcas', 'Calças', null, 'moda'),
  ('moda-camisetas', 'Camisetas', null, 'moda')
on conflict (id) do nothing;

insert into produtos (nome, preco, categoria_id, imagem_principal, em_estoque) values
  ('Smartphone Android 128GB', 12500, 'eletronica', 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600', true),
  ('Fones de Ouvido Bluetooth', 1800, 'eletronica', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600', true),
  ('Liquidificador Industrial 2L', 3200, 'casa', 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600', true),
  ('Conjunto de Panelas Inox (5 peças)', 4500, 'casa', 'https://images.unsplash.com/photo-1584990347449-a2d4c2c1f9d5?w=600', false),
  ('Tênis Desportivo Unissexo', 2200, 'moda-sapatilhas', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', true),
  ('Jaqueta Corta-Vento', 1950, 'moda-camisetas', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600', true),
  ('Furadeira Elétrica 750W', 3800, 'construcao', 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600', true),
  ('Kit de Chaves de Fenda (32 peças)', 950, 'construcao', 'https://images.unsplash.com/photo-1581147036324-c1c89c2c8b5c?w=600', true)
on conflict do nothing;
