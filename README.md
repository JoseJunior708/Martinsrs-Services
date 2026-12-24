# MartinRS Services

Loja generalista para automóveis, telemóveis, sapatilhas e calçado, eletrónica, áudio e vídeo, casa, acessórios e tintas/materiais de construção.

## 1. Requisitos

- Node.js 20 ou superior
- npm
- Uma base de dados PostgreSQL na Neon
- Um projeto Supabase para autenticação de utilizadores e armazenamento das fotografias carregadas pelo painel

## 2. Configurar a Neon (base de dados principal)

1. Cria um projeto na [Neon](https://neon.com/).
2. Na consola, abre **Connect** e copia a ligação pooled (hostname com `-pooler`).
3. Cria `.env.local` na raiz, usando `.env.example` como modelo, e coloca a ligação em `DATABASE_URL`.
4. Abre o SQL Editor da Neon e executa o ficheiro `neon/schema.sql` completo.
5. A aplicação passa a usar Neon para categorias, produtos, perfis, tentativas de login, cupons, pedidos, itens, favoritos e configurações.

Nunca publiques nem envies a `DATABASE_URL` para o GitHub. O `.gitignore` já ignora `.env.local`.

## 3. Supabase: autenticação e imagens

A Neon é a base de dados principal. O Supabase permanece nesta versão apenas para:

- Supabase Auth: criação de conta, login, sessão e permissões do administrador.
- Supabase Storage: guardar as fotografias enviadas pelo painel de administração.

No `.env.local`, configura `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`. No Supabase, cria um bucket público chamado `produtos` e configura as permissões de upload para utilizadores autenticados. Em Authentication, configura a confirmação de email de acordo com o fluxo que pretendes. Para testar o cadastro com entrada imediata, desativa a confirmação de email. Cria o utilizador administrador e, no SQL Editor do Supabase, atribui a função de admin (substitui o email):

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'admin@exemplo.com';
```

O projeto usa `app_metadata.role = admin` para proteger as rotas e ações administrativas.

## 4. Instalar e executar

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## 5. Fotografias do catálogo

Foram integradas **76 fotografias** do arquivo enviado, incluindo as fotografias de automóveis, telemóveis, calçado, eletrónica, acessórios e artigos para casa. Estão em `public/imagens/catalogo` e são apresentadas na galeria da página inicial e nas pesquisas por categoria.

Os ficheiros enviados não fornecem uma tabela fiável de preços para cada artigo. Por isso, as imagens importadas aparecem com **Preço sob consulta**. Não foram inventados preços. Quando os preços reais forem confirmados, os produtos devem ser cadastrados no painel, com a respetiva categoria, preço e fotografia; assim passam a ter ficha de produto e podem ser adicionados ao carrinho.

A categoria **Tintas e construção** já está criada. O arquivo não contém fotografias identificáveis de latas de tinta, pelo que os produtos dessa categoria devem ser adicionados pelo painel.

## 6. Migração de dados existentes

O esquema da Neon é criado por `neon/schema.sql`. A migração do esquema não copia automaticamente os registos que ainda estejam na base de dados antiga do Supabase. Antes de eliminar ou desativar o projeto antigo, exporta os produtos, categorias, cupons e pedidos e importa-os para as tabelas correspondentes na Neon. Mantém uma cópia de segurança do projeto antigo até confirmar os dados e testar a loja.

## 7. Funcionalidades

- Catálogo visual com as fotografias importadas e departamentos organizados.
- Pesquisa com sinónimos comuns: carros/automóveis/viaturas, celulares/telemóveis/iPhone, sapatilhas/ténis, tintas, computadores, colunas, televisores e eletrodomésticos.
- Login e criação de conta com fotografias de fundo distintas.
- Painel para produtos, categorias, pedidos, cupons, estatísticas e configurações.
- Favoritos, carrinho, histórico de pedidos e encaminhamento do pedido para WhatsApp.

## 8. Antes de publicar

- Configurar `DATABASE_URL` e as duas variáveis do Supabase no ambiente de produção.
- Confirmar o número real de WhatsApp em `src/lib/config.ts`.
- Cadastrar os preços reais e associar as fotografias aos respetivos produtos.
- Testar criação de conta, login de cliente, login de administrador, favoritos, pedidos e upload de imagens.
