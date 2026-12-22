# WM NOIR — Arquitetura e manual de atualização

## Visão geral

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Framework | **Astro 7** (site estático) | HTML pronto no build, zero JS desnecessário, ótimo para site editorial; hospeda em qualquer lugar. |
| Linguagem | **TypeScript** (modo strict) | Dados profissionais e projetos tipados: erro de digitação quebra o build, não o site. |
| Estilo | **CSS moderno + design tokens** | `src/styles/tokens.css` concentra paleta, tipografia, espaçamento e tempos. |
| Animação | **GSAP** (SplitText + ScrollTrigger) | Revelações de texto e imagem; ScrollTrigger só no parallax. Uma única biblioteca. |
| Transição entre páginas | **View Transitions nativas** (CSS) | Cortina vinho entre páginas sem framework de roteamento. Navegadores sem suporte trocam de página normalmente. |
| Fontes | **Bodoni Moda**, **Inter**, **IBM Plex Mono** (Fontsource, licença SIL OFL) | Auto-hospedadas, com preload das principais. |
| Imagens | `astro:assets` | WebP responsivo com várias larguras, `width/height` definidos, lazy loading fora da dobra. |

Sem rastreadores, sem jQuery, sem CDN externa: tudo é servido pelo próprio site.

## Estrutura

```
src/
  config/site.ts        marca, slogans, navegação, redes, contato, assuntos do contato
  data/
    photos.ts           biblioteca de fotos (import, descrição e enquadramento de cada uma)
    profile.ts          carreira (página /dev)
    projects.ts         projetos (/projects, /projects/[slug] e /dev)
    editorial.ts        ensaios fotográficos (/editorial)
    archive.ts          entradas do Archive
    journal.ts          estrutura do futuro NOIR JOURNAL (sem páginas ainda)
  i18n/ui.ts            textos de interface PT/EN
  styles/
    tokens.css          design tokens
    global.css          base, utilitários, grão, transições entre páginas
  scripts/
    main.ts             ponto de entrada
    motion.ts           sistema de animação declarativo (data-reveal, data-stagger, data-parallax)
    menu.ts             menu em tela cheia acessível
    cursor.ts           cursor personalizado (só mouse)
    lightbox.ts         visualizador ampliado (<dialog>)
    intro.ts            abertura editorial (1ª visita da sessão)
  components/
    Header, Menu, Footer, SocialLinks, SectionHeading, PageHeader,
    EditorialCard, ProjectCard, ImageReveal, Placeholder, Lightbox,
    Marquee, Cursor, Intro
    VideoPlate          vídeo vertical com pôster, legenda e Play/Pause
    art/                ilustrações vetoriais próprias: Imp (mascote), Crown,
                        ContactSheet, Wordmark, Palette
  layouts/BaseLayout.astro   SEO, Open Graph, fontes, scripts globais
  pages/                rotas: / /editorial /dev /archive /projects /projects/[slug]
                        /about /contact /404 /robots.txt
public/
  brand/                logotipos oficiais (SVG/PNG) gerados por `npm run brand`
  cv/                   currículo em PDF
  favicon.svg, favicon-32.png, apple-touch-icon.png, og.png
scripts/build-brand.mjs gerador da identidade tipográfica (texto → contornos vetoriais)
```

## Comandos

```bash
npm install         # instala dependências
npm run dev         # servidor local em http://localhost:4321
npm run build       # checa tipos + gera dist/
npm run preview     # serve dist/ localmente
npm run brand       # regenera logotipos, favicon e imagem de compartilhamento
```

## Como atualizar conteúdo

**Fotos novas** — coloque o arquivo em `src/assets/photos/` (o original em
`src/assets/photos/originais/`), registre em `src/data/photos.ts` com descrição (`alt`) e
enquadramento (`focus`, ex. `"50% 35%"` = horizontal% vertical%) e use pelo nome nas páginas.

**Capa da Home** — só tipográfica (WILLIAM / MARTINS. + tagline), ocupando a primeira tela.

**Vídeo** — `src/components/VideoPlate.astro`, usado no topo do Editorial ("Film 001"). Trocar o vídeo:
substitua `public/video/moto-ride.mp4` e `.webm` (sem áudio; comandos abaixo) e o pôster
`src/assets/photos/moto-ride-poster.webp`.

```bash
ffmpeg -i original.mp4 -an -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart public/video/moto-ride.mp4
ffmpeg -i original.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 public/video/moto-ride.webm
```

**Publicar um ensaio** — veja as instruções no topo de `src/data/editorial.ts`. Cada bloco é
uma "página": `wide` (tela ampla), `pair` (díptico), `tall-text` (vertical + texto),
`statement` (frase). Placas sem `src` aparecem como "Aguardando fotografia".

**Novo projeto** — acrescente um objeto em `src/data/projects.ts`. `kinds: ['independent']`
aparece em /projects; `['professional']` aparece em /dev; os dois, nos dois lugares.
A página `/projects/<slug>` é criada automaticamente.

**Carreira** — `src/data/profile.ts` (experiência, stack, serviços, formação).

**Nova entrada no Archive** — `src/data/archive.ts`.

**Redes e e-mail** — `src/config/site.ts`.

## Sistema de animação

Os componentes só declaram atributos; `src/scripts/motion.ts` faz o resto:

| Atributo | Efeito |
| --- | --- |
| `data-reveal="chars"` | letras sobem por máscara (manchetes) |
| `data-reveal="lines"` | linhas reveladas por máscara |
| `data-reveal="image"` | imagem revelada por recorte + zoom suave |
| `data-reveal="up"` / `"fade"` | bloco aparece (subindo ou não) |
| `data-stagger` | filhos entram em sequência |
| `data-parallax="0.12"` | parallax sutil (só telas ≥ 900 px) |
| `data-delay="0.2"` | atraso |
| `data-immediate` | anima ao carregar, sem esperar a rolagem |

Regras respeitadas: sem scroll hijacking, rolagem nativa, `prefers-reduced-motion` desliga
tudo (inclusive a abertura e as transições), conteúdo visível sem JavaScript (o estado
escondido só existe com a classe `html.js.motion`, e um temporizador de segurança remove
essa classe se o script falhar). O marquee só anima quando visível. O grão é estático.

## The Imp (mascote)

- Poses em `src/assets/imp/` (PNG transparente com contorno vinho), registradas em `src/data/imp.ts`.
- `<ImpPose pose="hero" hover="wave" extra={['point']} float />` (`src/components/art/ImpPose.astro`):
  `hover` troca a pose quando o ponteiro/foco entra no ancestral `.imp-host`; `extra` carrega poses para a
  página trocar com `data-state`; `float` faz o balanço parado (só com movimento permitido).
- Deixas: um elemento com `data-imp-cue="point"` dentro de `[data-imp-scope]` faz o Imp dali apontar
  enquanto o ponteiro/foco estiver nele (`src/scripts/imp.ts`). O mesmo arquivo tem o easter egg ("imp").
- Folhas originais e scripts de tratamento (tirar fundo, recortar, contorno) em `assets-src/imp/`.
- **Fotos com o Imp**: `assets-src/imp/scripts/compose.mjs` coloca uma pose sem contorno (`assets-src/imp/limpas/`) dentro de uma foto, com sombra, luz de contorno e tom da cena. Cada cena é uma linha (foto, pose, posição dos pés, altura). Saída em `src/assets/photos/imp/`; o gato aparece em 3 placas das séries de `src/data/editorial.ts` (objeto `withImp`); cenas com `off: true` ficam guardadas.

## Estudos de caso, Archive e compartilhamento

- **Estudo de caso**: `src/pages/projects/[slug].astro` gera uma página por projeto de `src/data/projects.ts`.
  Campos opcionais: `company`, `category`, `status`, `problem`, `solution`, `development`, `integrations`,
  `challenges`, `result`, `demoData` (mostra "Telas com dados ilustrativos"). Seção vazia não aparece.
- **Archive**: cada entrada tem `kind` (categorias em `archiveKinds`); o índice "Contents" no topo é montado
  sozinho. `films` (curtas: título, status, pôster, sinopse, trailer, créditos) e `devlog` (diário) só aparecem
  quando preenchidos.
- **Imagens de compartilhamento**: `npm run brand` gera `public/og.png` (Home) e `public/og/*.png`; cada página
  escolhe a sua com `<BaseLayout image="/og/editorial.png">`.
- **Progresso de leitura**: `<BaseLayout progress>` liga a linha vinho no topo (Editorial e estudos de caso).
- **Marquee**: botão de pausa, pausa com o mouse em cima e para com "reduzir movimento".
- **Visualizador de fotos**: setas, teclado, ESC, contador e swipe no celular.

## Idiomas (botão PT/EN)

O HTML sai em português. O botão **PT / EN** do cabeçalho troca, no navegador, só os textos
marcados como traduzíveis e salva a escolha (`localStorage`). Marca (WM NOIR), nomes de seção
(Editorial, Projects, Archive…) e títulos editoriais nunca mudam.

- Nos dados: `{ pt: '…', en: '…' }` (tipo `L` em `src/i18n/t.ts`); string simples = não traduz.
- Nas páginas: `<T t={{ pt: '…', en: '…' }} as="p" class="…" />` (só elementos sem marcação dentro).
- `src/scripts/lang.ts` faz a troca; `motion.ts` refaz a divisão de linhas dos títulos animados.

### Rotas por idioma (futuro)

Português é o idioma principal; nomes editoriais ficam em inglês. `src/i18n/ui.ts` já tem
os textos de interface em PT e EN. Para lançar o inglês depois da revisão:
1. ativar `i18n` no `astro.config.mjs` (`locales: ['pt', 'en']`, `defaultLocale: 'pt'`);
2. criar `src/pages/en/...` reaproveitando os componentes;
3. traduzir os arquivos de `src/data` (ex.: `profile.en.ts`).
Nada em inglês incompleto foi publicado.

## NOIR JOURNAL (futuro)

A estrutura de dados está em `src/data/journal.ts` (volume, edição, data, capa, ensaio,
projetos). Quando houver a primeira edição: criar `src/pages/journal/index.astro` e
`src/pages/journal/[issue].astro`. A Home pode então receber a capa da edição atual.

## Clube do Bruto — wmnoir.com.br/bruto (projeto separado)

Página de links para a bio do Instagram do grupo de promoções. Usa só o domínio: não tem menu, fontes nem estilo da
WM NOIR, não é linkada pelo site, fica fora do sitemap e com `noindex`.

- **Link do grupo, frase e produtos:** `src/data/bruto.ts`.
- **Fixar um produto:** foto em `src/assets/bruto/produtos/`, importar em `bruto.ts` e acrescentar em `products`
  (`name`, `store`, `href`, `image`; `description` = uma frase que vende, só com o que o anúncio comprova; `price` só se conferido; `affiliate: true` mostra o aviso de afiliado). Lista vazia =
  a área não aparece.
- **Página:** `src/pages/bruto.astro`. **Ícone e imagem de compartilhamento:** `node scripts/build-bruto.mjs`.

## Publicação — wmnoir.com.br no GitHub Pages

Hospedagem: **GitHub Pages** do próprio repositório (grátis, HTTPS automático).
Domínio: **wmnoir.com.br**, registrado no **Registro.br**, usando os DNS do próprio Registro.br.

**Como funciona:** cada `git push` na branch `main` dispara `.github/workflows/deploy.yml`,
que roda `npm run build` e publica a pasta `dist/`. Para atualizar o site basta editar,
commitar e dar push na `main`.

**Configuração (uma vez só):**

1. GitHub → repositório → *Settings → Pages* → *Build and deployment* → **Source: GitHub Actions**.
2. Mesma tela → **Custom domain: `wmnoir.com.br`** → *Save*. Depois que o DNS propagar,
   marcar **Enforce HTTPS**.
3. Registro.br → domínio → **Configurar endereçamento → Modo avançado** (sem trocar os
   servidores DNS) → entradas:

| Tipo | Nome | Dados |
| --- | --- | --- |
| A | *(vazio)* | 185.199.108.153 |
| A | *(vazio)* | 185.199.109.153 |
| A | *(vazio)* | 185.199.110.153 |
| A | *(vazio)* | 185.199.111.153 |
| CNAME | www | uiwill.github.io |

Opcional (IPv6): AAAA com 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153 e
2606:50c0:8003::153. Opcional (segurança): verificar o domínio em *GitHub → Settings (da
conta) → Pages → Add a domain*, que pede um registro TXT.

O arquivo `public/CNAME` existe por compatibilidade; com publicação via Actions, o domínio
vale pelo que está configurado em *Settings → Pages*.

**Outra hospedagem** (Cloudflare Pages, Netlify, Vercel): comando `npm run build`, pasta `dist`,
variável `SITE_URL=https://wmnoir.com.br`.

## Qualidade medida (build de produção, Lighthouse 12, 29/11/2026, com fotos e vídeo)

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Home (desktop) | 100 | 100 | 100 | 100 |
| Home (mobile, 4G simulado) | 92 | 100 | 100 | 100 |
| /editorial (mobile) | 94 | 100 | 100 | 100 |
| /about (mobile) | 97 | 100 | 100 | 100 |
| /archive (mobile) | 97 | 100 | 100 | 100 |
| /dev (mobile, medição anterior) | 98 | 100 | 100 | 100 |
| /contact (mobile, medição anterior) | 98 | 100 | 100 | 100 |

No mobile da Home, o LCP (~3 s simulado) inclui a abertura editorial da primeira visita.
Sem estouro horizontal em 375 px; com `prefers-reduced-motion` o conteúdo aparece na hora e o
vídeo não toca sozinho (fica o pôster, com botão Play).


### Medição de 30/11/2026 (Lighthouse, celular simulado, build de produção)

| Página | Desempenho | Acessib. | Boas práticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 | 0,91 s | 0 |
| /editorial | 100 | 100 | 100 | 100 | 1,27 s | 0 |
| /projects | 95 | 100 | 100 | 100 | 2,95 s | 0 |
| /projects/controle-agro | 97 | 100 | 100 | 100 | 2,57 s | 0 |
| /archive | 97 | 100 | 100 | 100 | 2,64 s | 0 |

O LCP acima de 2,5 s em Projects/Archive vem da animação de entrada do título/texto, que espera o JavaScript na simulação de celular lento (4G lento + CPU 4x). CLS 0 em todas.
