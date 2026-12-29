# DIO Blog

Blog em [Next.js](https://nextjs.org/) 12 com [Tailwind CSS](https://tailwindcss.com/) 3 e [MDX](https://mdxjs.com/), feito para o desafio 5 da trilha React da DIO. Baseado no [nextjs-blog-theme](https://github.com/netlify-templates/nextjs-blog-theme), da Netlify.

## Como rodar

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>. Sem configuração nenhuma, o blog usa os posts mock de [`data/mock-posts.json`](data/mock-posts.json).

## Usando o Supabase

Copie `.env.example` para `.env.local` e preencha `SUPABASE_URL` e `SUPABASE_ANON_KEY`. O blog espera uma tabela `posts`, com permissão de leitura para a chave `anon`:

| Coluna | Conteúdo |
| --- | --- |
| `id` | identificador usado na URL `/posts/[id]` |
| `title` | título |
| `description` | resumo |
| `body` | conteúdo em Markdown/MDX |
| `created_at` | data de publicação |

O `body` é processado como MDX, que pode executar JavaScript. Publique apenas conteúdo de autores de confiança.

## Personalização

| Variável | Descrição |
| --- | --- |
| `BLOG_NAME` | nome do blog |
| `BLOG_TITLE` | título da página inicial |
| `BLOG_FOOTER_TEXT` | texto do rodapé |
| `BLOG_THEME` | tema de cores definido em `themes.js` (`default`) |
| `BLOG_FONT_HEADINGS` | fonte dos títulos: `sans-serif`, `serif` ou `monospace` |
| `BLOG_FONT_PARAGRAPHS` | fonte do texto: `sans-serif`, `serif` ou `monospace` |

## Testes

Com o servidor rodando sem as variáveis do Supabase, execute em outro terminal:

```bash
npx cypress run
```

```bash
npm run lint
```
