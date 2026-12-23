# Segurança

Resumo do que está aplicado, em relação à lista de 20 pontos.

1. Chaves de API: ficam em `.env.local`, fora do código.
2. Segredos no Git: ainda não há repositório. Faz `git init` só depois de teres o `.gitignore` na pasta.
3. Chave pública no banco: só se usa a chave `anon`.
4. RLS: ativado em todas as tabelas.
5. Dados sensíveis: palavras-passe são tratadas pelo Supabase Auth.
6. Autenticação no servidor: `src/proxy.ts` protege `/admin` e `/conta`.
7. Restringir acessos: cada cliente só vê os seus pedidos e favoritos; só o admin escreve em produtos, categorias, cupons e configurações (função `is_admin()`).
8. Mass assignment: as ações montam os campos um a um.
9. Cookies de sessão: geridos pelo `@supabase/ssr`.
10. Hash de senhas: feito pelo Supabase Auth.
11. Limite de tentativas: login do admin, login e cadastro de clientes (tabela `tentativas_login`).
12. Proteção contra bots: falta. Ativa hCaptcha ou Turnstile em Authentication, Settings, e depois é preciso pôr o widget nos formulários.
13. Consultas parametrizadas: o cliente Supabase já trata disso.
14. Validação de entradas: Zod em produtos, categorias, cupons, contacto e configurações.
15. Conteúdo de utilizadores: o React escapa o texto por padrão.
16. Uploads: tipo e tamanho validados no servidor (máximo 5MB).
17. Respostas enxutas: as consultas pedem só as colunas necessárias.
18. Cabeçalhos de segurança: em `next.config.ts`.
19. HTTPS: a Vercel força automaticamente.
20. Dependências: corre `npm run audit-seguranca` de vez em quando.

Nota: quem cria um pedido como convidado não precisa de conta. Isso é intencional e é por isso que a criação de pedidos é aberta a qualquer visitante.
