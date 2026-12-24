# Migração de dados do Supabase para Neon

A estrutura de destino está em `schema.sql`. Esta migração não apaga nem altera a base antiga.

1. Faça backup/exportação das tabelas `categorias`, `produtos`, `perfis`, `tentativas_login`, `cupons`, `pedidos`, `itens_pedido`, `favoritos` e `configuracoes` do banco antigo.
2. Execute `schema.sql` na Neon.
3. Importe primeiro `categorias`, depois `perfis`, `cupons`, `produtos`, `pedidos`, `itens_pedido`, `favoritos`, `tentativas_login` e `configuracoes`, respeitando as chaves estrangeiras.
4. Para contas Supabase existentes, os IDs em `perfis.id` devem ser preservados exatamente como UUID em formato texto. O Supabase Auth continua a validar as sessões.
5. Teste contagens e amostras antes de mudar a aplicação para produção. Não elimine a base antiga até a validação terminar.

As tabelas da aplicação na Neon são acedidas apenas no servidor através de `DATABASE_URL`. Não exponha essa variável em componentes cliente.
