# NEW WRLD — site institucional

> **Bem-vindo ao novo mundo.**
> Site oficial da NEW WRLD: tecnologia, inovação, estratégia, marketing e
> soluções digitais.

Single-page application em React + TypeScript, com rotas acessórias para as
páginas legais e para o erro 404. Dark mode, animações sensíveis à preferência
de movimento do usuário e identidade visual aplicada a partir do material
oficial da marca.

---

## Sumário

1. [Começando](#começando)
2. [Configuração](#configuração) ← **comece por aqui**
3. [Envio do formulário](#envio-do-formulário)
4. [Publicação](#publicação)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Imagens](#imagens)
7. [Sistema de design](#sistema-de-design)
8. [Conteúdo editável](#conteúdo-editável)
9. [Limitações conhecidas](#limitações-conhecidas)
10. [Acessibilidade e performance](#acessibilidade-e-performance)

---

## Começando

**Requisitos:** Node.js 20.19+ ou 22.12+ (testado em 24.19) e npm 10+.

```bash
npm install          # instala as dependências
npm run dev          # ambiente local em http://localhost:5173
```

| Script                 | O que faz                                                      |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento com recarga instantânea.             |
| `npm run build`        | Checagem de tipos + build de produção em `dist/`.                |
| `npm run preview`      | Serve o `dist/` localmente, igual à produção.                    |
| `npm run lint`         | Só a checagem de tipos do TypeScript.                            |
| `npm run format`       | Formata o código com Prettier.                                   |
| `npm run images`       | Regera as imagens otimizadas e os favicons a partir de `Imagens/`. |

> **Windows:** o `npm install` pode avisar que `sharp` e `esbuild` têm scripts
> de instalação pendentes. Rode `npm approve-scripts sharp` e
> `npm approve-scripts esbuild` uma vez.

---

## Configuração

**Tudo o que muda de uma empresa para outra está em um único arquivo:**

### 📄 [`src/config/site.ts`](src/config/site.ts)

WhatsApp, e-mail, horário e Instagram estão **preenchidos com os dados reais**.
Os campos que seguem vazios — telefone fixo, LinkedIn, YouTube e Behance — estão
assim porque a empresa não tem esses canais, não por falta de configuração: nada
foi inventado. A interface se adapta sozinha: o que não estiver preenchido é
ocultado ou redirecionado para o formulário.

| Campo                | Exemplo                              | Efeito se ficar vazio                              |
| -------------------- | ------------------------------------ | -------------------------------------------------- |
| `site.url`           | `https://newwrld.com.br`             | Links canônicos e Open Graph ficam relativos.       |
| `contact.whatsapp`   | `5511999999999` (só dígitos, com 55) | Botão flutuante leva ao formulário em vez do chat.  |
| `contact.email`      | `contato@newwrld.com.br`             | O canal de e-mail some do contato e do rodapé.      |
| `contact.phone`      | `(11) 99999-9999`                    | Exibido no card de WhatsApp quando preenchido.      |
| `contact.hours`      | `segunda a sexta, 9h às 18h`         | Linha de horário some do formulário.                |
| `social.instagram`   | `https://instagram.com/...`          | Ícone não é renderizado.                            |
| `social.linkedin`    | `https://linkedin.com/company/...`   | Ícone não é renderizado.                            |
| `social.behance`     | `https://behance.net/...`            | Sem efeito: falta a entrada em `Footer.tsx`.        |
| `forms.endpoint`     | já preenchido (Web3Forms)            | **Formulário valida mas não envia** (aviso visível).|

### Antes de publicar

- [x] ~~Preencher `contact` e `social`~~ — WhatsApp, e-mail, horário e Instagram
      estão no ar; os demais canais não existem.
- [x] ~~Ativar o envio do formulário~~ — ligado no Web3Forms (próxima seção).
- [x] ~~Trocar as URLs relativas do bloco `og:image`~~ — `og:image` e
      `twitter:image` já apontam para a URL absoluta de `site.url`.
- [x] ~~Descomentar a linha `Sitemap:` em `public/robots.txt`~~ — já aponta para
      `https://new-wrld.vercel.app/sitemap.xml`.
- [ ] Revisar `src/pages/Privacy.tsx` e `src/pages/Terms.tsx` com apoio jurídico.
- [ ] Conferir se há depoimentos reais e autorizados antes de ligar
      `features.testimonialsPublished`.

---

## Envio do formulário

> ✅ **Estado atual: o formulário envia, pelo Web3Forms.**
> Não há back-end próprio: o POST sai do navegador do visitante direto para a
> API do Web3Forms, que encaminha a mensagem por e-mail para a caixa vinculada
> à `access_key`. A chave fica visível no JavaScript publicado — é assim que o
> serviço foi desenhado, e ela só autoriza entregar mensagem naquela caixa.
> Se começar a chegar spam, gere outra chave e troque em `src/config/site.ts`.
>
> Para mudar o e-mail que recebe: a caixa é definida no cadastro da chave, não
> no código. Peça uma chave nova para o novo endereço.
>
> Esvaziar `forms.endpoint` desliga o envio. Aí o formulário volta a validar os
> campos e, ao enviar, exibe um aviso explícito ao visitante oferecendo
> WhatsApp ou e-mail (quando configurados) — melhor avisar do que simular um
> sucesso que não houve.

Para trocar de serviço, escolha **um** e preencha `forms` em
`src/config/site.ts`.

### Opção A — Formspree (mais simples, tem plano gratuito)

1. Crie um formulário em [formspree.io](https://formspree.io) e copie o
   endpoint (`https://formspree.io/f/SEU_ID`).
2. Em `src/config/site.ts`:

```ts
export const forms: Forms = {
  endpoint: 'https://formspree.io/f/SEU_ID',
  encoding: 'formdata',
  extraFields: {},
};
```

### Opção B — Web3Forms (sem cadastro, só uma chave) — **em uso**

1. Pegue a `access_key` em [web3forms.com](https://web3forms.com).
2. Em `src/config/site.ts`:

```ts
export const forms: Forms = {
  endpoint: 'https://api.web3forms.com/submit',
  encoding: 'json',
  extraFields: {
    access_key: 'SUA-CHAVE-AQUI',
    subject: 'Novo contato pelo site NEW WRLD',
  },
};
```

### Opção C — Back-end próprio

```ts
export const forms: Forms = {
  endpoint: 'https://api.seudominio.com.br/contato',
  encoding: 'json',
  extraFields: {},
};
```

O corpo enviado é:

```json
{
  "nome": "...",
  "empresa": "...",
  "whatsapp": "(11) 99999-9999",
  "email": "...",
  "servico": "...",
  "mensagem": "...",
  "origem": "https://.../#contato"
}
```

Mais os campos de `forms.extraFields` e, montados no `ContactForm`, os dois
nomes reservados do Web3Forms que dependem do que o visitante digitou:
`from_name` (nome de quem escreveu) e `replyto` (para quem o Responder aponta).

É sucesso quando a resposta vem 2xx **e** o corpo não traz `success: false` —
o Web3Forms às vezes recusa com HTTP 200. Serviço que não devolve esse campo
vale pelo status. Em back-end próprio, lembre de liberar CORS para o domínio
do site.

---

## Publicação

O build gera arquivos estáticos em `dist/`, servíveis por qualquer hospedagem.

```bash
npm run build
```

### Importante: reescrita de rotas (SPA)

O site usa rotas reais (`/politica-de-privacidade`, `/termos-de-uso`). O
servidor precisa devolver `index.html` para qualquer caminho desconhecido,
senão essas páginas dão 404 ao serem acessadas diretamente.

<details>
<summary><strong>Vercel</strong></summary>

Crie `vercel.json` na raiz:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

Depois: importe o repositório em [vercel.com](https://vercel.com). Build
command `npm run build`, output `dist`.

</details>

<details>
<summary><strong>Netlify</strong></summary>

Crie `public/_redirects` com uma linha:

```
/*  /index.html  200
```

Build command `npm run build`, publish directory `dist`.

</details>

<details>
<summary><strong>Hospedagem com cPanel / Apache</strong></summary>

Envie o conteúdo de `dist/` para `public_html/` e crie um `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

</details>

<details>
<summary><strong>Nginx</strong></summary>

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

</details>

---

## Estrutura do projeto

```
.
├─ Imagens/                    Arquivos originais da marca (fonte da verdade)
├─ public/                     Servido como está: favicons, robots, manifest
├─ supabase/
│  └─ schema.sql               Banco do NEW WRLD LAB (área desligada)
├─ scripts/
│  └─ optimize-images.mjs      Pipeline WebP + favicons + Open Graph
└─ src/
   ├─ config/
   │  ├─ site.ts               ⭐ Contatos, redes, integrações, navegação
   │  ├─ links.ts              ⭐ Botões da página /links (link da bio)
   │  └─ lab.ts                Textos do NEW WRLD LAB (área desligada)
   ├─ data/
   │  ├─ solutions.ts          As 8 soluções e o desenho do bento grid
   │  ├─ projects.ts           Projetos conceituais do portfólio
   │  ├─ previewTemplates.ts   Textos da prévia instantânea (#previa)
   │  ├─ labSeed.ts            Acervo inicial do LAB (área desligada)
   │  └─ content.ts            Pilares, método, diferenciais, FAQ
   ├─ assets/
   │  ├─ images/               WebP gerados pelo pipeline
   │  └─ lqip.json             Miniaturas embutidas para carregamento suave
   ├─ styles/index.css         Tokens, utilitários e animações da marca
   ├─ lib/
   │  ├─ lab/                  Dados do LAB — área desligada, código mantido
   │  └─ …                     Helpers puros (cn, máscaras, scroll, motion)
   ├─ hooks/                   Movimento reduzido, seção ativa, spotlight…
   ├─ components/
   │  ├─ ui/                   Primitivas: Button, Container, GlowCard…
   │  ├─ layout/               Header, Footer, Preloader, Embers, FAB
   │  ├─ links/                Cartões e cenário da página /links
   │  ├─ lab/                  Peças do LAB — área desligada, código mantido
   │  └─ sections/             Uma seção da home por arquivo
   ├─ pages/
   │  ├─ lab/                  Telas do LAB — área desligada, código mantido
   │  └─ …                     Home, Links, Privacy, Terms, NotFound
   ├─ App.tsx                  Rotas e camadas globais
   └─ main.tsx                 Ponto de entrada
```

### Onde mexer para cada tipo de mudança

| Quero mudar…                     | Arquivo                               |
| -------------------------------- | ------------------------------------- |
| Telefone, e-mail, redes sociais  | `src/config/site.ts`                  |
| Textos de uma seção              | `src/components/sections/<Seção>.tsx` |
| Lista de serviços                | `src/data/solutions.ts`               |
| Projetos do portfólio            | `src/data/projects.ts`                |
| Perguntas do FAQ                 | `src/data/content.ts`                 |
| Segmentos e textos da prévia     | `src/data/previewTemplates.ts`        |
| Etapas do método / diferenciais  | `src/data/content.ts`                 |
| Cores, fontes, espaçamentos      | `src/styles/index.css` (bloco `@theme`) |
| Itens do menu                    | `src/config/site.ts` → `navigation`   |
| Botões da página `/links`        | `src/config/links.ts`                 |

### O NEW WRLD LAB — a biblioteca de prompts (`/prompts`) — **DESLIGADA**

> **Fora do ar desde 8 de dezembro de 2026.** A biblioteca falava com quem quer
> executar sozinho — educador, desenvolvedor, curioso de IA. O público da NEW
> WRLD é o empresário que contrata, então a área foi desligada em vez de
> continuar atraindo gente que não vai comprar.
>
> **Desligada, não apagada.** As rotas saíram de `src/App.tsx` e `/prompts*`
> redireciona para a home; o sitemap e o `robots.txt` já não a mencionam. O
> código continua inteiro em `src/pages/lab`, `src/components/lab`,
> `src/lib/lab`, `src/config/lab.ts`, `src/data/labSeed.ts` e
> `supabase/schema.sql` — e, como nada mais o importa, ele não entra no pacote
> publicado: o visitante não baixa um byte dele. Para religar, devolva os
> `lazy` e as rotas em `src/App.tsx`, a entrada do sitemap e a regra do
> robots.txt.
>
> O resto desta seção descreve como ela funciona, para o dia em que voltar.

Área irmã do site, com cabeçalho, menu e rodapé próprios. O seguidor vê um
código na legenda do carrossel (`NW001`), chega aqui e copia o comando — sem
cadastro, sem DM. Rotas:

| Rota               | O que é                                        |
| ------------------ | ---------------------------------------------- |
| `/prompts`         | a biblioteca pública, com busca e categorias   |
| `/prompts/nw001`   | a página de um prompt, com endereço próprio    |
| `/prompts/admin`   | o painel de cadastro, protegido por senha      |

Três coisas importam ao mexer nela:

- **Prompt não se cadastra no código.** O conteúdo vive no Supabase e entra
  pelo painel; publicar lá aparece aqui sem novo _deploy_. O que está em
  `src/data/labSeed.ts` é só a base inicial e a rede de segurança — ver abaixo.
- **Categoria não existe como lista.** Cada prompt carrega o rótulo que o
  cadastro escreveu, e as abas são o conjunto desses rótulos: cadastrar numa
  categoria nova cria a aba, despublicar o último prompt dela apaga a aba.
  Grafias que só diferem em caixa, espaço ou acento contam como a mesma.
- **O código é permanente.** `NW001` é gerado por uma sequência do banco, não
  se edita e não se reaproveita depois de uma exclusão — a legenda de um post
  já publicado continua valendo.

#### Ligar o banco de dados

Sem Supabase, a biblioteca funciona em modo de reserva: serve o acervo inicial
de `src/data/labSeed.ts` e o painel mostra o que falta configurar. Para ligar:

1. crie um projeto em [supabase.com](https://supabase.com) e rode
   [`supabase/schema.sql`](supabase/schema.sql) inteiro no SQL Editor dele —
   o arquivo cria a tabela, as políticas de segurança, o balde de imagens e,
   opcionalmente, importa o acervo inicial;
2. em **Authentication → Users**, crie o usuário que vai entrar no painel;
3. em **Settings → API**, copie _Project URL_ e a chave _anon public_;
4. na Vercel, defina `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` e publique
   de novo (variável de ambiente só entra no pacote em um _build_ novo).

A chave _anon_ fica visível no JavaScript publicado, e isso é o previsto: quem
decide o que cada pedido pode fazer é a política de linha (RLS) do banco.
A chave **`service_role` nunca entra no front-end** — ela ignora a RLS e vale
como a senha do banco inteiro.

### A página `/links` — o link da bio do Instagram

`/links` é a alternativa própria ao Linktree: o visitante chega do Instagram,
escolhe um canal e sai em um toque. Três coisas importam ao mexer nela:

- **Ela não usa a moldura do site.** Em `App.tsx`, a bandeira `chrome` omite
  cabeçalho, rodapé, preloader, barra de progresso e botão flutuante nessa
  rota. Só as brasas de fundo (`Embers`) continuam, porque são as partículas
  do cenário dela. Nenhuma página do site institucional foi alterada por isso.
- **Todo o conteúdo vem de `src/config/links.ts`** — atendentes, números,
  perfil e a ordem dos botões. Não há telefone escrito dentro de componente.
- **Campo vazio não vira link quebrado.** Sem número, o botão é renderizado
  desativado, com "Em breve", fora da ordem de tabulação.

Para trocar um atendente, edite `attendants` em `src/config/links.ts`: nome,
primeiro nome (usado no cumprimento da mensagem automática do WhatsApp),
número só com dígitos e a versão formatada que aparece no cartão.

### O cartão da Apple Wallet

`wallet/` gera o cartão digital que fica na carteira do iPhone — formato
`storeCard` (o mesmo dos cartões de fidelidade), com QR Code apontando para
`/links`. Não é parte do site: é um arquivo `.pkpass` gerado por script.

```bash
npm run wallet:preview   # prévia em PNG, sem precisar de certificado
npm run wallet:csr       # chave + pedido de certificado para a Apple
npm run wallet           # gera, assina e empacota o .pkpass
```

Conteúdo em [`wallet/pass.config.mjs`](wallet/pass.config.mjs); os dados da
empresa continuam vindo de `src/config/site.ts`, sem repetição. Instalar no
iPhone exige certificado do Apple Developer Program (US$ 99/ano) — o passo a
passo completo está em [`wallet/README.md`](wallet/README.md).

Para distribuir pelo site, basta copiar o `.pkpass` para `public/`: o
`vercel.json` já serve essa extensão com `application/vnd.apple.pkpass`, que
é o que faz o Safari abrir a tela "Adicionar à Carteira".

---

## Imagens

Os arquivos originais ficam em `Imagens/`. O pipeline converte tudo para WebP,
recorta as logos e gera favicons e a imagem de compartilhamento:

```bash
npm run images
```

| Origem                              | Gerado                            | Onde aparece          |
| ----------------------------------- | --------------------------------- | --------------------- |
| Render do escritório com a lâmpada  | `hero-lampada-holografica.webp`   | Hero e fundo do contato |
| Smartphone + leitor NFC             | `nfc-aproximacao.webp`            | — (ilustrava a seção NFC, removida) |
| Lâmpada vertical com chama          | `lampada-chama-vertical.webp`     | Seção Sobre nós, só para quem pediu menos movimento |
| Lockup NEW WRLD                     | `logo-lockup.webp`                | Cabeçalho e rodapé    |
| Símbolo isolado da lâmpada          | `simbolo-lampada.webp`            | Favicon, preloader, detalhes |
| 5 artes de produto NFC (`nfc-*`)    | `nfc-art-*` e `nfc-cover-*`       | Capas do portfólio (só as `nfc-cover-*`; as `nfc-art-*` ficaram sem uso com a saída da seção NFC) |
| 5 artes de conceito (`conceito-*`)  | `conceito-cover-*`                | Capas do portfólio    |
| —                                   | `public/og-image.jpg`             | Compartilhamento em redes |

### Vídeo — a chama do "Sobre nós"

`src/assets/video/sobre-lampada-chama.mp4` (720×1280, 7,9 s, **2,1 MB**) é o
único vídeo do site e o maior arquivo do projeto — para comparar, todo o
JavaScript dá 106 kB comprimido. Ele toca em loop, sem som e sem controles,
no lugar onde antes ficava a foto parada.

Não entra no pipeline de `npm run images`: não é imagem, e não há ferramenta de
vídeo instalada aqui. Foi copiado à mão para `src/assets/video/`, de onde o
Vite o versiona como qualquer outro asset.

- **Custo.** Só é baixado por quem rola até a seção: navegador nenhum inicia um
  vídeo em autoplay fora da tela, e `preload="metadata"` segura o resto.
- **Para encolher** (recomendado, se houver `ffmpeg` disponível): reencodar em
  WebM/VP9 ou AV1 costuma levar esse arquivo para perto de 400 kB, com uma
  fonte `<source>` por formato e o MP4 como último recurso.
- **Movimento reduzido.** Quem tem `prefers-reduced-motion` ativo recebe a arte
  parada (`lampada-chama-vertical.webp`), não o vídeo pausado — um vídeo com
  autoplay desligado deixaria a moldura preta em alguns navegadores.

### As capas do portfólio são compostas, não recortadas

As artes chegam como peças verticais 4:5 com texto gravado — título, e nas de
conceito também selo, descrição e botão. Um recorte 16:11 direto ou pegaria
esse texto (que o card desenha de novo, em cima) ou fecharia tanto que a peça
sumiria. Então `composeNfcCover` em `scripts/optimize-images.mjs` **monta** a
capa: recorta só o produto pelo retângulo `product`, e o assenta sobre a
própria arte desfocada e escurecida, com as bordas esmaecidas.

Para ajustar o enquadramento de uma capa, mexa no `product` da peça em
`NFC_ART` ou `CONCEPT_ART` — são frações da imagem, não pixels, então
sobrevivem a uma reexportação em outra resolução. Onde texto e produto se
sobrepõem, `hide` dissolve a faixa de texto antes do recorte.

### Duas observações importantes

**1. A marca gravada no hero foi apagada.** A render original traz o logotipo
no canto superior esquerdo, exatamente onde fica o logo do cabeçalho. O
pipeline copia um trecho limpo do próprio fundo por cima, com as bordas
esmaecidas (`eraseHeroWatermark` em `scripts/optimize-images.mjs`). Se você
trocar a imagem do hero, revise ou remova esse passo.

**2. Duas imagens previstas no briefing não existiam no pacote:**

- a foto de um profissional interagindo com holografia (seção Sobre nós) — no
  lugar dela entrou o vídeo da lâmpada em chamas (ver "Vídeo" acima), com o
  recorte vertical da lâmpada como alternativa parada;
- a render da sala de reuniões futurista (fundo do contato) — usamos a cena do
  hero espelhada, recortada e muito escurecida.

Quando os arquivos existirem, basta trocar os imports em
`src/components/sections/About.tsx` e `src/components/sections/Contact.tsx`,
e acrescentar os jobs correspondentes em `scripts/optimize-images.mjs`.

> As cenas de escritório são **peças publicitárias conceituais** e não
> representam uma sede física da empresa — isso está declarado nos Termos de uso.

---

## Sistema de design

Tokens definidos em `src/styles/index.css`, dentro do bloco `@theme` do
Tailwind v4. Alterar ali propaga para o site inteiro.

### Paleta

| Token               | Hex       | Uso                                   |
| ------------------- | --------- | ------------------------------------- |
| `electric`          | `#2563EB` | Azul elétrico — ações e destaques     |
| `electric-900`/`deep` | `#0B3D91` | Azul profundo — fundos e gradientes  |
| `surface`/`graphite` | `#0B0F14` | Grafite — superfícies                |
| `void`              | `#05070A` | Preto do fundo da página              |
| `soft`              | `#F8FAFC` | Branco suave — texto principal        |
| `neutral-gray`      | `#64748B` | Cinza neutro — texto de apoio         |
| `absolute`          | `#000000` | Preto absoluto — rodapé               |

### Tipografia

- **Montserrat** (600/700/800) — títulos, chamadas, números.
- **Inter** (400/500/600) — textos, menus, interface.

Carregadas do Google Fonts com `preconnect` e `display=swap`. Escalas fluidas
(`text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `text-eyebrow`)
usam `clamp()` — não há breakpoints de tamanho de fonte espalhados pelo código.

### Utilitários próprios

`text-gradient`, `text-metal`, `glass`, `hairline`, `border-glow`,
`grid-texture`, `spotlight`, `mask-fade-x`, `mask-fade-b`, além das classes
`.aurora`, `.noise`, `.sheen` e `.ember-pulse`.

---

## Conteúdo editável

### Projetos do portfólio — dois tipos, declarados

Os dez itens de `src/data/projects.ts` se dividem pelo campo `concept`:

- **`concept: false`** — os cinco produtos **NFC**, reais, da própria NEW WRLD,
  com a arte oficial de cada peça. Sem selo: não há nada de hipotético neles.
- **`concept: true`** — site, identidade, loja, landing e reposicionamento.
  São **peças demonstrativas** de linguagem visual e escopo, com selo
  "Conceito" no card e aviso no modal. **Nenhum cliente, contrato ou resultado
  real é citado.** Os nomes descrevem o tipo de trabalho em vez de inventar uma
  marca fictícia, que dava a impressão errada de ser um cliente.

Os dez cards usam imagem (`image`). O componente `ProjectMockup` segue no
projeto como rede de segurança: quando um card não tem `image`, ele desenha
uma composição em CSS no lugar — é o comportamento automático, não um estado
de erro.

Ao promover um conceito a trabalho entregue: troque `concept` para `false`,
atualize `name`, `summary` e `scope`, e aponte `image` para a captura real.
O selo e o aviso somem sozinhos.

### Depoimentos — estrutura em demonstração

A seção existe e mostra a estrutura pronta (foto, nome, empresa, estrelas,
texto), mas **nenhum depoimento fictício é publicado**. Para ligar:

1. preencha o array `testimonials` em
   `src/components/sections/Testimonials.tsx` com depoimentos reais e
   autorizados por escrito;
2. mude `features.testimonialsPublished` para `true` em `src/config/site.ts`.

Para remover a seção inteira, use `features.showTestimonialsSection: false`.

### FAQ

As respostas em `src/data/content.ts` são institucionais e **não citam preços,
prazos nem garantias** — esses pontos dependem de cada projeto.

### Prévia instantânea — template, não IA

A seção `#previa` ([`Preview.tsx`](src/components/sections/Preview.tsx) +
[`PreviewFrame.tsx`](src/components/sections/PreviewFrame.tsx)) deixa o visitante
digitar o nome do próprio negócio e ver uma página se montar na hora.

**Não há IA, chave de API, servidor nem custo por uso.** É composição de template
em [`src/data/previewTemplates.ts`](src/data/previewTemplates.ts): seis segmentos
× quatro formatos (site, landing, loja, cardápio) × seis cores. Tudo acontece no
navegador do visitante — nada é enviado para fora e nada é salvo. O aviso no fim
da seção promete exatamente isso ao visitante; **se um dia a prévia passar a
chamar um serviço externo, esse texto precisa mudar junto.**

**Entrada pelo portfólio.** Os cards de `#projetos` cujo formato existe aqui
(`preview` preenchido em [`src/data/projects.ts`](src/data/projects.ts)) ganham
o botão "Ver com meu nome": ele rola até o estúdio da prévia já montado naquele
formato, e sugere o segmento quando a peça implica um ramo óbvio
(`previewSegment`). O recado trafega por um evento —
[`src/lib/previewRequest.ts`](src/lib/previewRequest.ts) — porque as duas seções
são irmãs, e subir o estado até `Home` faria a página inteira remontar a cada
tecla digitada no nome do negócio.

Quatro peças ficaram **sem** o botão de propósito: identidade visual,
reposicionamento e as peças físicas de NFC. A prévia monta páginas, não objetos
nem marcas — apontá-las para um formato qualquer prometeria uma coisa e
entregaria outra.

Três regras ao mexer:

- **Preços e itens são exemplos de preenchimento.** Não representam tabela da
  NEW WRLD nem de cliente nenhum. Mantenha-os genéricos e redondos.
- **O nome entra sempre no começo do título**, seguido de pontuação
  (`${brand}: …`). Assim a frase funciona com qualquer nome, sem depender de
  gênero ou artigo.
- **A maquete reorganiza pela largura dela, não pela da tela.** As variantes
  `@xl:` vêm de uma container query. Trocar por `lg:` quebra dois casos de uma
  vez: o quadro de celular no monitor e a janela de navegador no celular.

---

## Limitações conhecidas

| # | Limitação | Como resolver |
| - | --------- | ------------- |
| 1 | Duas imagens do briefing não existiam; há substitutas no lugar. | Ver [Imagens](#imagens) |
| 2 | Cinco dos dez projetos são conceitos (os de site, marca e loja). Os cinco de NFC são produtos reais. | Trocar os conceitos por trabalhos entregues |
| 3 | Sem depoimentos reais. | Coletar, autorizar e publicar |
| 4 | Sem analytics. Os campos existem em `integrations`, mas nada é carregado. | Adicionar o script desejado no `index.html` |
| 5 | Textos legais são modelo-base. | Revisar com apoio jurídico |
| 6 | A prévia cobre seis segmentos fixos. Quem não se encaixa escolhe o mais próximo. | Acrescentar um segmento em `previewTemplates.ts` |
| 7 | O único canal sem endereço próprio é o e-mail: `suporte.newwrld@gmail.com` é Gmail, não um domínio da marca. | Registrar domínio próprio e migrar a caixa |
| 8 | _(em suspenso — a área está desligada)_ A prévia de compartilhamento de um prompt (`/prompts/nw001`) usa a imagem padrão do site no WhatsApp, no Facebook e no LinkedIn. Esses robôs leem o HTML cru, antes de o React rodar; só o Google executa o JavaScript e enxerga a capa do prompt. | Renderizar no servidor ou pré-gerar o HTML de cada prompt |
| 9 | _(em suspenso — a área está desligada)_ Quem abrir `/prompts/nw001` direto baixa o acervo inteiro para mostrar um prompt. Com algumas dezenas é irrelevante; com centenas, deixa de ser. | Paginar a biblioteca e buscar o prompt avulso pelo código |

---

## Acessibilidade e performance

**Acessibilidade**

- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Link "Pular para o conteúdo" como primeiro elemento focável.
- Foco visível em azul elétrico em todos os controles.
- Modal de projeto com foco preso, retorno de foco e fechamento por `Esc`.
- Accordion do FAQ com `aria-expanded` e `aria-controls`.
- Filtros do portfólio com `role="tablist"` e `aria-selected`.
- Formulário com rótulos associados, `aria-invalid` e erros em texto.
- Imagens decorativas com `alt=""` e `aria-hidden`.
- Maquete da prévia marcada como `aria-hidden` — é desenho, não interface — com
  um resumo em texto (`aria-live`) que descreve o que está sendo mostrado. O
  resumo **não** inclui o nome digitado, senão o leitor de tela anunciaria cada
  tecla. Por isso nada dentro da maquete é focável: só `<span>`, nunca `<button>`.
- **`prefers-reduced-motion` respeitado em toda parte:** parallax, partículas,
  preloader e animações de entrada são desligados, e o conteúdo continua
  totalmente legível e navegável.

**Performance**

- Imagens em WebP, dimensionadas para o uso real (o lockup do cabeçalho tem
  800 px, não 1400).
- `loading="lazy"` em tudo que está fora da primeira tela; o hero usa
  `fetchpriority="high"`.
- Miniaturas embutidas (LQIP) evitam o retângulo vazio enquanto a imagem carrega.
- Páginas legais e 404 carregadas sob demanda (`React.lazy`).
- React, Framer Motion e o código do site em chunks separados, para o cache do
  navegador sobreviver aos deploys.
- Partículas em um único `<canvas>` que pausa quando a aba perde o foco.
- Animações restritas a `transform` e `opacity`.

---

© 2026 NEW WRLD. Todos os direitos reservados.
**Bem-vindo ao novo mundo.**
