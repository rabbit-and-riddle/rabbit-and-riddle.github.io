# Auditoria e preparação de publicação

## Escopo

- Foi testado o build estático do Astro servido localmente em `127.0.0.1:4322`, após `npm ci` e build limpo.
- Foram conferidas 16 rotas de conteúdo em inglês e PT-BR e a rota 404.
- A auditoria visual anterior comparou as páginas à implementação React do histórico Git. Foram verificadas 96 combinações de rota e largura (360, 390, 768, 1024, 1440 e 1920 px). Capturas locais em `baseline/` e `visual-final/` são ignoradas pelo Git.

## Resultados confirmados

- `npm ci`: aprovado. `npm run check` e `npm run build`: aprovados, sem erros, avisos ou dicas do Astro. Build estático gerou 17 HTMLs.
- Links internos e referências a recursos nos HTMLs gerados: 449 verificações, sem destinos ausentes.
- Sitemap: 16 URLs de conteúdo, com alternates EN/PT-BR. Todos os HTMLs têm `lang`, canonical, hreflang e metadados Open Graph. Favicon, manifesto, `robots.txt`, sitemap e 404 estão em `dist/`.
- axe-core 4.14.1: zero violações WCAG/boas práticas nas 17 páginas, após corrigir hierarquia de títulos, rótulos de links e contraste do carimbo decorativo de Contact.
- Lighthouse desktop, quatro páginas representativas:

  | Página | Desempenho | Acessibilidade | Boas práticas | SEO |
  | --- | ---: | ---: | ---: | ---: |
  | Home | 99 | 100 | 100 | 100 |
  | Contact | 98 | 100 | 100 | 100 |
  | Portfolio | 95 | 100 | 100 | 100 |
  | Estudo de caso | 97 | 100 | 100 | 100 |

  FCP medido entre 0,6 e 0,9 s, LCP entre 0,6 e 1,3 s e TBT 0 ms. A medição é sintética e local, com Vivaldi/Chromium, e pode variar entre execuções.
- Formulário Contact: o `mailto:` gerado foi capturado pelo evento cancelável de teste, sem abrir um cliente nem enviar mensagem. Assunto e corpo codificados incluíram os valores preenchidos. A cópia para a área de transferência retornou `breno.soares.roc@gmail.com` após permissão explícita ao navegador.
- Portfólio e estudos: links locais, filtros e comparadores foram verificados na auditoria visual/funcional anterior. React continua isolado no `SampleWorkbench`.
- Teclado, responsividade e movimento: foram registrados o link “Skip to content”, estados de foco, zero overflow horizontal nas larguras testadas e respeito a `prefers-reduced-motion` (animações reduzidas a 0,01 ms no teste emulado).

## Correções desta preparação

- Corrigido o `mailto` do formulário, que usava rótulos fora do escopo do script, e passou a reutilizar `buildMailto` com rótulos localizados.
- Ajustados os nomes acessíveis da marca e do seletor de idiomas e a hierarquia semântica do portfólio e da ilha comparadora.
- Melhorado o contraste do ornamento tipográfico de Contact.
- Criado `public/og-rabbit-riddle.png` em 1200 × 630 e atualizado `og:image` para PNG, mantendo o SVG original.

## Limitações

- O Lighthouse observou folhas CSS com cerca de 3 KB de possível economia, regras não usadas de 17–18 KB, bloqueio de renderização ligado principalmente à folha externa do Google Fonts e cerca de 38 KB de JavaScript não utilizado no estudo de caso. A ilha React é necessária ao comparador. A minificação CSS automática do Lightning CSS falha neste projeto com `Unexpected token Function("source")`; esbuild não é dependência instalada. Mantivemos a configuração que compila e evitamos ampliar a stack por uma economia pequena.
- O domínio de produção não foi acessado nem publicado. As medições foram feitas localmente, então HTTPS, CDN e renderização real dos cartões sociais ainda dependem da publicação autorizada.
- As capturas completas continuam locais e ignoradas pelo Git para não versionar arquivos volumosos.

Nenhum merge, push ou publicação foi feito.
