# WM NOIR — O que precisa da sua revisão

Nada foi inventado. Tudo que veio do site antigo ou do currículo e não pôde ser
confirmado está listado aqui. Marque cada item quando resolver.

## 1. Fotografias (prioridade)

- [ ] **Foto principal da Home** — hoje é provisória: `src/assets/photos/portrait-bw.png`
      (a selfie em preto e branco do site antigo, 1000×1000 px). Ela fica um pouco suave no
      desktop. Ideal: foto horizontal com pelo menos **2400 px de largura**, cinematográfica
      (moto, moda, luz artística). Para trocar, substitua o arquivo ou mude o `import` em
      `src/pages/index.astro`.
- [ ] **Ensaio 001 (Editorial)** — 4 placas estão como "Aguardando fotografia".
      Ver `src/data/editorial.ts` (instruções no topo do arquivo).
- [ ] **About** — usa o mesmo retrato. Trocar por outra foto sua quando houver.
- [ ] A mesma foto aparece em 4 lugares (Home, folha de contato, Editorial, About) até chegarem as novas.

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
- [ ] Ensaio 001 — título provisório "Beautifully Unconventional." (sugestão do documento, não publicado ainda).

## 6. Rastreamento

- [ ] O site antigo tinha **Google Analytics (G-80XVHS2NWN)** e **Meta Pixel (756368293168994)**.
      O site novo **não tem nenhum rastreador**, como pede o documento. Se quiser medir visitas,
      sugiro algo sem cookies (Plausible, Umami ou Cloudflare Web Analytics) — só com sua autorização.

## 7. Publicação

- [ ] Domínio **wmnoir.com** — verificar disponibilidade e comprar.
- [ ] Escolher onde publicar (ver `docs/ARQUITETURA.md`, seção "Publicação").
- [ ] Nada foi publicado nem enviado ao GitHub. A versão pública antiga continua no ar, intacta.
