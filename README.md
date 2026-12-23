# Martinrs Services

## Como rodar no teu computador

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Configurar o Supabase (por ordem)

1. O ficheiro `.env.local` já tem a URL e a chave pública do teu projeto.
2. No SQL Editor do Supabase, corre estes três ficheiros pela ordem:
   1. `supabase/schema.sql`
   2. `supabase/migracao-contas-pedidos.sql`
   3. `supabase/migracao-configuracoes.sql`
   Se o editor mostrar "Backend error", confere no Table Editor se as tabelas apareceram. Se não, corre o ficheiro em blocos mais pequenos.
3. Em Authentication, cria o teu utilizador admin (marca "Auto Confirm User") e depois corre esta linha, trocando pelo teu email:
   ```sql
   update auth.users set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'::jsonb
   where email = 'teu-email@exemplo.com';
   ```
4. Em Storage, cria o bucket `produtos` (público) e uma policy de INSERT para `authenticated`. Detalhes em `supabase/README-storage.md`.
5. Em Authentication, Settings, desativa "Confirm email" para o cadastro de clientes entrar logo.

## Publicar o site (Vercel)

1. Cria uma conta grátis em vercel.com.
2. Põe o projeto no GitHub (o `.gitignore` já protege o `.env.local`).
3. Na Vercel, "Add New Project" e escolhe o repositório.
4. Antes de publicar, em "Environment Variables", adiciona as duas variáveis do `.env.local`: `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Clica em Deploy. A Vercel já serve tudo em HTTPS.
6. Depois de publicar, no Supabase, em Authentication, URL Configuration, coloca o endereço do teu site em "Site URL".
7. Em `next.config.ts` já está o domínio do teu Supabase para as imagens. Se usares outro domínio de imagens, adiciona-o lá.

## Imagens e apresentação visual\n\nA página inicial inclui uma galeria responsiva com fotografias selecionadas do arquivo de imagens fornecido. As páginas de entrada do cliente e do administrador usam um fundo visual de sapatilha em tons verde-escuro e creme. As imagens da galeria ficam em `public/imagens`. Para associar uma fotografia a um produto específico do catálogo e fazê-la aparecer na respetiva ficha, continua a ser necessário cadastrar/editar esse produto no painel e guardar a imagem no Storage do Supabase.\n\n## O que o site tem

Cliente: catálogo com categorias e subcategorias, página de cada produto, busca com filtros e paginação, favoritos, conta opcional (compra como convidado ou com conta), cupons, histórico de pedidos.

Admin: produtos (com busca e paginação), categorias e subcategorias, pedidos com aviso ao cliente por WhatsApp, cupons, estatísticas e configurações (percentagem do sinal e liga/desliga de promoções).

Páginas legais: política de privacidade e termos de uso, ligadas no rodapé.

## O que ainda falta

1. Número de WhatsApp real em `src/lib/config.ts`.
2. Estoque com quantidade numérica.
3. Vários administradores.
4. CAPTCHA no login (ver SEGURANCA.md).
5. Pagamento automático por M-Pesa/e-Mola.
6. Política de trocas e devoluções (ficou de fora por pedido).
