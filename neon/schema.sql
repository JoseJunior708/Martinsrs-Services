-- MartinRS Services — esquema principal para Neon PostgreSQL.
-- Executar uma vez no SQL Editor da Neon antes de iniciar a aplicação.
-- A autenticação continua no Supabase Auth; os IDs dos utilizadores são guardados como texto.

create extension if not exists pgcrypto;

create table if not exists categorias (
  id text primary key,
  titulo text not null,
  descricao text,
  categoria_pai_id text references categorias(id) on delete set null,
  criado_em timestamptz not null default now()
);

create table if not exists produtos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  preco numeric(12,2) not null check (preco >= 0),
  categoria_id text references categorias(id) on delete set null,
  imagem_principal text,
  imagem_hover text,
  em_estoque boolean not null default true,
  descricao text,
  criado_em timestamptz not null default now()
);
create index if not exists idx_produtos_categoria on produtos(categoria_id);
create index if not exists idx_produtos_nome on produtos using gin (to_tsvector('simple', nome));

create table if not exists perfis (
  id text primary key,
  nome text,
  telefone text,
  criado_em timestamptz not null default now()
);

create table if not exists tentativas_login (
  id bigint generated always as identity primary key,
  email text not null,
  criado_em timestamptz not null default now()
);
create index if not exists idx_tentativas_login_email_data on tentativas_login(email, criado_em desc);

create table if not exists cupons (
  codigo text primary key,
  tipo text not null check (tipo in ('percentual', 'fixo')),
  valor numeric(12,2) not null check (valor > 0),
  ativo boolean not null default true,
  validade date,
  usos_maximos integer,
  usos_atuais integer not null default 0,
  criado_em timestamptz not null default now()
);

create table if not exists pedidos (
  id uuid primary key default gen_random_uuid(),
  cliente_id text references perfis(id) on delete set null,
  nome_contato text not null,
  telefone_contato text not null,
  subtotal numeric(12,2) not null check (subtotal >= 0),
  desconto numeric(12,2) not null default 0,
  valor_sinal numeric(12,2) not null,
  cupom_codigo text references cupons(codigo) on delete set null,
  status text not null default 'pendente' check (status in ('pendente', 'confirmado', 'entregue', 'cancelado')),
  criado_em timestamptz not null default now()
);
create index if not exists idx_pedidos_cliente on pedidos(cliente_id, criado_em desc);

create table if not exists itens_pedido (
  id bigint generated always as identity primary key,
  pedido_id uuid not null references pedidos(id) on delete cascade,
  produto_id uuid references produtos(id) on delete set null,
  nome text not null,
  preco numeric(12,2) not null,
  quantidade integer not null check (quantidade > 0)
);

create table if not exists favoritos (
  cliente_id text not null references perfis(id) on delete cascade,
  produto_id uuid not null references produtos(id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key(cliente_id, produto_id)
);

create table if not exists configuracoes (
  id integer primary key default 1 check (id = 1),
  percentual_sinal numeric(5,4) not null default 0.5 check (percentual_sinal > 0 and percentual_sinal <= 1),
  promocoes_ativas boolean not null default true,
  atualizado_em timestamptz not null default now()
);
insert into configuracoes(id, percentual_sinal, promocoes_ativas) values (1, 0.5, true) on conflict (id) do nothing;

insert into categorias(id,titulo,descricao,categoria_pai_id) values
 ('automoveis','Automóveis','Carros, carrinhas e outras viaturas',null),
 ('telemoveis','Telemóveis','Smartphones e acessórios para telemóveis',null),
 ('calcado','Sapatilhas e calçado','Sapatilhas, sapatos e sandálias',null),
 ('eletronica','Eletrónica','Computadores, acessórios e tecnologia',null),
 ('audio-video','Áudio e vídeo','Colunas, televisores e consolas',null),
 ('casa','Casa e eletrodomésticos','Eletrodomésticos e utilidades domésticas',null),
 ('acessorios','Acessórios','Relógios e acessórios diversos',null),
 ('construcao','Tintas e construção','Tintas, ferramentas e materiais de construção',null),
 ('moda','Moda','Vestuário e acessórios',null)
on conflict (id) do update set titulo=excluded.titulo, descricao=excluded.descricao;
