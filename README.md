# Santa Rita - Casa dos Colchões

Site da loja (vitrine + página de produto) e painel administrativo, com dados no Supabase.

## Páginas
- `index.html` — página inicial com a vitrine
- `produto.html?id=…` — detalhes de um produto
- `login.html` — acesso ao painel (só administradores)
- `politica-de-privacidade.html` — Política de Privacidade (LGPD) e cookies
- `dashboard.html` — painel: produtos, fotos, estoque e métricas

## Arquivos
- `style.css` — visual da loja, produto e login
- `dashboard.css` — visual do painel
- `script.js`, `enhancements.js`, `refinamento.js` — funcionamento da loja
- `dashboard.js` — funcionamento do painel
- `cookies.js` — aviso de cookies; só carrega o Google Maps se o visitante aceitar
- `supabase.js` — conexão com o Supabase
- `logo-*.png`, `logo-santa-rita-transparente.svg` — logos e ícone da aba

## Supabase (rodar uma vez, no SQL Editor)
1. `seguranca.sql` — cria a tabela de administradores e as regras de acesso
2. `liberar-admin.sql` — cadastra o e-mail do administrador

## Publicar
Envie todos os arquivos desta pasta, juntos e na mesma pasta, para a hospedagem.
