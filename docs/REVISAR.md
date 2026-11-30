# WM NOIR — O que precisa da sua revisão

Nada foi inventado. Tudo que veio do site antigo ou do currículo e não pôde ser
confirmado está listado aqui. Marque cada item quando resolver.

## 1. Fotografias e vídeo

Fotos recebidas em 29/11/2026 já aplicadas (biblioteca em `src/data/photos.ts`; originais
intactos em `src/assets/photos/originais/` — só no seu computador, fora do Git, porque o original
da caveira mostra a etiqueta de entrega). A selfie antiga saiu do site (está no histórico do Git, commit 7522315).

| Onde | Foto |
| --- | --- |
| Home — capa | só tipográfica (sem fotos, a pedido) |
| Home — card Digital | setup em preto e branco (dois monitores e teclado) |
| Editorial — Film 001 "The Ride." | vídeo da moto (topo da página) |
| Home — card Editorial | **vídeo da moto** rodando (com botão de pausa) |
| Editorial — Ensaio 001 "After Hours." | moto à noite, sinuca, luz vermelha, chapéu, lua, caveira, boxe |
| Editorial — Ensaio 002 "The Art of Being Undefined." | moto no céu carregado, muro de pedra, aquário, capacete, pasto, barco |
| Editorial — folha de contato | 12 quadros; círculo vermelho na blusa vermelha (5A, meio da 2ª fileira) e X vermelho na caveira (3A, topo da última coluna) |
| Editorial — Mood board "Influences." | boca com crucifixo, parede Helmut Newton, vinil Måneskin |
| About | aquário (perfil) |
| Archive — Entry 004 "Memento." | caveira no espelho |

- [ ] **Mood board**: as três imagens novas (crucifixo, parede de pôsteres do Helmut Newton e o vinil
      do Måneskin) entraram como **referências**, identificadas assim na página, e não como fotos suas.
      Os pôsteres e o selo do disco são obras/marcas de terceiros. Se alguma for foto sua, me avise
      que eu levo para um ensaio. Se forem do Pinterest, o ideal é trocar por fotos suas com o tempo.
- [ ] **Foto do setup** (card Digital): confirmar se é sua.
- [ ] **Cortes**: na foto da caveira tirei a etiqueta de entrega que aparecia na mesa; na do
      boxe, a legenda de música no topo. Originais preservados.
- [ ] **Ficou de fora**: a selfie com flash que tem o selo "Ai" no canto (edição por IA —
      o documento pede para não usar).
- [ ] **Resolução**: as fotos vieram comprimidas (máx. 1600 px; algumas com ~330 px, como
      pasto, lua, barco e capacete). Se tiver os **arquivos originais** (da câmera/galeria, não
      do WhatsApp), mande — ficam bem mais nítidos, principalmente no desktop.
- [ ] **Vídeo**: veio do WhatsApp em 464×832 (agora no topo do Editorial, no tamanho real). O
      original em resolução maior melhora a nitidez. Hoje: MP4 1,7 MB + WebM 1,6 MB, sem áudio, toca só quando visível, com botão de pausa.
- [ ] **Frase da Home** trocada para **"Leather, Ink & Code."** + "Engines, tattoos and systems — one
      independent world." Texto do Film 001 e "Twelve frames, one keeper." também são rascunhos.
- [ ] **Textos de direção de arte (rascunhos meus)**: títulos dos ensaios ("After Hours." e
      "The Art of Being Undefined." vieram das sugestões do documento), legendas "Plate I —
      Night ride" etc., as frases "After dark, everything is a little more honest." e
      "Leather, salt water and red dirt. Same person, different weather.", o texto ao lado da
      foto em luz vermelha e a descrição do "Memento".

## 1b. Estrutura nova (29/11, noite)

- Home: capa tipográfica + redes grandes → capítulos roláveis Editorial / Projects / Archive.
- **Projects** (`/projects`, antigo Digital; `/dev` redireciona) — só projetos + habilidades.
  Experiência, formação e serviços continuam em `src/data/profile.ts` e no currículo em PDF.
- **Archive** reúne os projetos independentes (Hollow Crown, WM NOIR) e a arte.
- **Botão PT/EN** no topo: traduz só textos de leitura; marca, nomes de seção e títulos editoriais
  ficam fixos. Textos traduzíveis usam `{ pt, en }` nos dados ou o componente `<T>`.
- [ ] **Fecha Fiscal** e **Controle Agro** entraram a partir da sua imagem de capa — falta informar
      status, tecnologias, seu papel e links. **Dnotas**: confirmar se o painel da imagem é seu.
- [ ] Textos novos para revisar: chamadas dos capítulos da Home, About reescrito, "Leather, Ink & Code."
- [ ] "Fashion" virou **"Style"** em todo o site (tagline: "Technology. Style. Art. Identity.").

## 1c. Fase 02 — The Imp e refinos (30/11)

- [ ] **The Imp virou um gato preto** (chifrinhos, gravata vinho, luvas, cauda em pá, tridente), a partir da
      folha que você mandou. As 6 poses que faltavam (câmera, notebook, apontando, dando de ombros, susto,
      encostado) foram geradas no Higgsfield com a sua folha como referência. Recebeu um **contorno vinho**
      para não sumir no fundo preto. Biblioteca de poses: `src/data/imp.ts`.
- [ ] **Onde ele aparece**: 404 (perdido com o mapa; dá de ombros no hover e aponta para o botão), Home
      (acenando dentro da coroa; aponta para o texto no hover), Archive (de tridente; acena no hover),
      curtas de terror (pipoca; leva susto no hover), rodapé (espiando por cima da linha), Editorial
      (fotografando; flash no hover), Projects (notebook; aponta para o e-mail), About (encostado, ao lado
      de "Never defined by a single thing."), Contact (acenando).
- [ ] **Easter egg**: digitar "imp" em qualquer página faz ele subir no canto e acenar (dica no console).
- [ ] **404**: a frase do brief era "Even the devil gets lost sometimes." — como ele agora é um gato,
      troquei por **"Curiosity got the cat lost."** (tradução: "A curiosidade fez o gato se perder.").
- [ ] **Nome**: mantive "The Imp" (em inglês, *imp* também é o pestinha travesso). Se quiser outro nome, é só trocar.
- [ ] **About — Leather, Ink & Code**: usei a leitura do brief (Leather = estilo e atitude; Ink = identidade,
      tatuagem e expressão artística; Code = tecnologia, desenvolvimento e criação) + o fechamento
      "Never defined by a single thing." — é proposta editorial, revise.
- [ ] **Projects**: CTA novo "Have a project in mind? / Let's build something." com e-mail e currículo.
- [ ] **Contact**: 6 categorias (Software Development, Career Opportunities, Creative Projects,
      Style & Photography, Collaborations, Business Partnerships) — cada uma abre o e-mail com assunto próprio.
- [ ] **Higgsfield**: sobrou 1 crédito no plano gratuito. A sua folha do gato tem resolução menor que a do
      Higgsfield (ampliei 1,55× localmente); com mais créditos dá para fazer um upscale 4K dela (custa 2).

## 1d. Fase 02 — segunda leva (30/11)

- [ ] **Controle Agro corrigido**: o site dizia "aplicativo e painel web… funciona no computador". Pelo
      MAPA_COMPLETO_DO_APP.md ele é **app mobile (Android e iOS, Flutter + Firebase, offline com Hive)**. Texto,
      etiquetas e tecnologias corrigidos, e a imagem agora mostra **só o celular** (recortei da sua imagem; o
      notebook com painel foi tirado porque essa versão não existe). Se tiver um mockup oficial só de celular, troco.
- [ ] **Capa dos Projects (Home e imagem de compartilhamento)**: ainda mostra um notebook com o Controle Agro.
      É a capa que você escolheu — me diga se quer manter ou se faço uma versão com o Agro só no celular.
- [ ] **Estudos de caso** (`/projects/fecha-fiscal`, `/projects/dnotas`, `/projects/controle-agro`): seções
      01 Overview · 02 The Problem · 03 The Solution · 04 Development · 05 Technology Stack · 06 The Result.
      Só aparece o que está preenchido em `src/data/projects.ts`. **Campos para você preencher**:
  - Fecha Fiscal: `role` (seu papel), `stack`, `company` (o site diz que é operado por outra empresa), `status`, `result`.
  - Dnotas: `status`, `development` (como foi construído), `result`.
  - Controle Agro: `role`, `status` (está nas lojas?), `result`.
  - "The Problem" de cada um foi escrito a partir do que o produto resolve (site oficial / mapa do app) — revise.
  - Resultados (clientes, notas emitidas, etc.) **não foram inventados**: a seção 06 só aparece quando você preencher.
- [ ] **Archive**: agora tem um índice por categoria (Game Development, Short Films, Art Direction, Illustration,
      Experiments, Brand Identity). "Memento" (a caveira) ficou em **Experiments** — confirme.
- [ ] **Curtas e diário do Hollow Crown**: estrutura pronta (`films` e `devlog` em `src/data/archive.ts`); nada
      aparece até existir conteúdo real (pôster, sinopse, trailer, créditos / entradas do diário).
- [ ] **Imagens de compartilhamento** por página (Editorial, Projects, Archive, About) em `public/og/` — geradas com
      `npm run brand`. Usei suas fotos sem alterar (só recorte): Editorial = luz vermelha na poltrona, About = aquário.
- [ ] **Abertura da Home**: mantida no tempo atual, como você pediu.

## 1e. Fotos com o Imp (30/11)

- [ ] Série nova no Editorial: **Series 003 — "Strange Company."** (6 fotos suas com o gato: fotografando você na moto, apontando na sinuca, com pipoca na luz vermelha, levando susto no aquário, acenando no muro e de guarda com o tridente na tempestade).
- [ ] Você não foi alterado: o gato, a sombra dele e uma luz de contorno são colocados por cima. As fotos originais continuam iguais nas outras séries, na capa e no About.
- [ ] Título "Strange Company.", frase "Nine lives, no rules." e subtítulo "Fotografia e desenho animado na mesma página." — revise.
- [ ] Para mudar posição/tamanho do gato em uma foto: editar a cena em `assets-src/imp/scripts/compose.mjs` e rodar `node assets-src/imp/scripts/compose.mjs`.

## 2. Dados profissionais (`src/data/profile.ts`)

- [ ] "Aberto a oportunidades e projetos" (selo no topo do /dev) — confirmar se é verdade hoje.
- [ ] Dnotas, **2023 — atual**: continua lá? O currículo dizia "2 anos" (hoje seriam ~3).
- [ ] UNINTER (ADS) **2022 — 2025**: curso concluído? Se sim, dá para escrever "concluído".
- [ ] EBAC Full Stack **2024**: confirmar.
- [ ] Inglês "intermediário": confirmar.
- [ ] Removi os **níveis** das tecnologias ("avançado", "intermediário") e as métricas não
      verificáveis do site antigo: "15+ horas economizadas/semana", "0 documentos perdidos",
      "Performance 95+", "RSpec 90%+ cobertura". Se você tiver como comprovar, dá para voltar.
- [ ] Tecnologias que estavam só nos ícones do site antigo e **não** entraram: PHP, WordPress,
      Shopify, Figma, Wix. Quer incluir alguma?

## 3. Projetos (`src/data/projects.ts`)

- [ ] **Hollow Crown** — nome público é "Hollow Crown" ou "Hollow Crow"? O texto diz só:
      jogo de ação sombrio, independente, na Unreal Engine, em desenvolvimento. Aprovar ou ajustar.
      Nenhuma imagem do jogo foi usada (a capa é uma ilustração própria de coroa de espinhos).
- [ ] **Envio-Docs** — o currículo dizia "confidencial", mas o site antigo linkava o login
      (`enviossdocss.flutterflow.app`). Pode manter o link público?
- [ ] **UaiViu**, **ValidaBR**, **Dnotas** — informar os anos (deixei sem data).
- [ ] **ValidaBR** — o botão é "Solicitar código" por e-mail. Se o repositório puder ser público, me passe o link.
- [ ] Outros projetos seus que poderiam entrar (ex.: o app de gestão de rebanho). Só entram com sua confirmação.

## 4. Contato e redes (`src/config/site.ts`)

- [ ] Confirmar se continuam ativos: Instagram **@7will_martins**, TikTok **@williamemanoel7**,
      GitHub **UiWill**, LinkedIn **william-martins-83b9ba344**.
- [ ] **Telefone/WhatsApp**: não aparece no site novo (proteção de dados). Ele ainda está
      **dentro do PDF do currículo** (`public/cv/William-Martins-CV.pdf`) e no site antigo.
      Se não quiser o telefone público, gere um PDF sem ele.
- [ ] O currículo em PDF é o mesmo do site antigo — atualizar se houver versão nova.
- [ ] **Formulário**: o site antigo tinha EmailJS configurado. Não reativei porque não dá para
      testar sem enviar e-mails de verdade. A página de contato usa links de e-mail com assunto
      pronto (funcionam sempre). Se quiser o formulário de volta, eu configuro e testamos juntos.

## 5. Textos

- [ ] **About** (`src/pages/about.astro`) — é um rascunho escrito a partir das suas informações.
      Leia e reescreva do seu jeito; o tom deve ser seu.
- [ ] Frase de abertura do About (do documento mestre): "I exist somewhere between technology and art…"

## 6. Rastreamento

- [ ] O site antigo tinha **Google Analytics (G-80XVHS2NWN)** e **Meta Pixel (756368293168994)**.
      O site novo **não tem nenhum rastreador**, como pede o documento. Se quiser medir visitas,
      sugiro algo sem cookies (Plausible, Umami ou Cloudflare Web Analytics) — só com sua autorização.

## 7. Publicação

- [x] Domínio **wmnoir.com.br** comprado no Registro.br.
- [ ] GitHub → *Settings → Pages*: Source **GitHub Actions** e Custom domain **wmnoir.com.br**.
- [ ] Registro.br: registros A e CNAME (tabela em `docs/ARQUITETURA.md`, seção "Publicação").
- [ ] Depois que o DNS propagar: marcar **Enforce HTTPS** no GitHub.
