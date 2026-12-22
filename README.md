# Rabbit & Riddle

Site estático oficial da Rabbit & Riddle, uma iniciativa independente voltada à localização de jogos para português brasileiro, revisão linguística, LQA, adaptação cultural e desenvolvimento técnico. A identidade combina composição editorial, ilustrações SVG próprias e referências de fantasia vitoriana.

## Stack

- Astro 7 com saída estática e TypeScript.
- React 19 apenas para a ilha interativa `SampleWorkbench` nos estudos de caso.
- CSS moderno, tokens de design, Tailwind CSS 4 e `tw-animate-css`.
- GitHub Pages com GitHub Actions.

## Estrutura

```text
public/                 favicon, manifesto, robots.txt e sitemap.xml
src/components/         componentes Astro e a ilha React interativa
src/components/pages/   estruturas de conteúdo compartilhadas por idioma
src/layouts/            layout global, SEO e navegação
src/lib/i18n-data.ts    dicionários EN e PT-BR
src/lib/portfolio.ts    dados e tipos dos projetos demonstrativos
src/pages/              rotas Astro e páginas de estudos de caso
src/styles.css          tokens, estilos e animações
audit/visual-final/     resumo e dados pequenos da auditoria visual
.github/workflows/      build e publicação no GitHub Pages
```

As rotas em inglês ficam na raiz. As rotas em português usam `/pt-br/`. As duas variantes compartilham componentes e dados.

## Desenvolvimento local

Requer Node.js 22 e npm.

```sh
npm ci
npm run dev
```

O servidor de desenvolvimento informa o endereço local no terminal.

## Verificação, build e preview

```sh
npm run check
npm run build
npm run preview
```

O build executa `astro check` e gera os arquivos estáticos em `dist/`.

## Internacionalização

O inglês é o idioma padrão e o português brasileiro está sob `/pt-br/`. Os dicionários ficam em `src/lib/i18n-data.ts`; metadados, `lang`, canonical, hreflang, navegação e mensagens são resolvidos por idioma. Ao adicionar conteúdo, mantenha as duas variantes equivalentes e atualize o sitemap se uma nova rota for criada.

## Adicionar um projeto ou estudo de caso

1. Inclua o conteúdo e os dados localizados do projeto em `src/lib/portfolio.ts`, seguindo o tipo e os exemplos existentes.
2. Use um slug estável e adicione as amostras demonstrativas em inglês e português quando houver textos comparativos.
3. As rotas dinâmicas `src/pages/portfolio/[slug].astro` e `src/pages/pt-br/portfolio/[slug].astro` geram páginas estáticas via `getStaticPaths` e usam `CaseStudyPage.astro`.
4. Atualize os filtros/categorias e os links equivalentes entre idiomas quando necessário.
5. Confirme o conteúdo nos dois idiomas com `npm run check` e `npm run build`.

Identifique amostras como projetos demonstrativos. Não apresente estudos fictícios como trabalhos de clientes.

## Publicação no GitHub Pages

O site usa `site: https://rabbit-and-riddle.github.io`, base `/` e saída `static`, adequada ao domínio de organização. O workflow `.github/workflows/deploy.yml` executa `npm ci`, `npm run build`, publica `dist/` como artifact e usa `actions/deploy-pages`.

O workflow está configurado para a branch `migration/astro` e execução manual. No GitHub, a origem de Pages precisa estar configurada como **GitHub Actions**. Nenhuma publicação é realizada por comandos locais.

`public/robots.txt` aponta para `public/sitemap.xml`. O sitemap inclui as 16 rotas EN/PT-BR com alternates hreflang. A 404 personalizada é emitida como `dist/404.html`.

## Auditoria

O resumo dos testes visuais, responsivos, funcionais e as limitações está em [`audit/visual-final/README.md`](audit/visual-final/README.md). Capturas PNG ficam locais e são ignoradas pelo Git.
