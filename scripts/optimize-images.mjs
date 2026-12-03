/**
 * NEW WRLD — pipeline de otimização de imagens
 * ------------------------------------------------------------------
 * Lê os arquivos originais de /Imagens, gera versões WebP otimizadas
 * em /src/assets/images e os derivados do favicon em /public.
 *
 * Uso:  npm run images
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const SRC = join(ROOT, 'Imagens');
const OUT = join(ROOT, 'src', 'assets', 'images');
const PUB = join(ROOT, 'public');

/**
 * As cinco artes de produto NFC são posts verticais 4:5 com o título
 * já gravado na imagem. Cada uma rende DOIS arquivos:
 *
 *   • `nfc-art-*`   → a arte inteira, para a galeria da seção NFC,
 *                     onde ela aparece grande e o texto gravado ajuda;
 *   • `nfc-cover-*` → só o produto, recortado em 16:11 para a capa do
 *                     card de portfólio. Sem o recorte, o título
 *                     gravado brigaria com o título do próprio card e
 *                     ficaria ilegível no tamanho pequeno da grade.
 *
 * A capa NÃO é um recorte simples. Um recorte 16:11 de uma arte 4:5
 * ou pega o texto gravado ao lado do produto, ou fecha tanto que vira
 * close do logotipo e a peça some. Então a capa é COMPOSTA:
 *
 *   fundo  → a própria arte, desfocada e escurecida até o texto virar
 *            mancha de cor (mantém a luz e a paleta da cena original);
 *   frente → só o produto, recortado pelo retângulo `product` e
 *            encaixado inteiro no quadro, com as bordas esmaecidas
 *            para a emenda com o fundo não aparecer.
 *
 * `product` é descrito em frações da imagem, não em pixels, para o
 * ajuste sobreviver a uma reexportação em outra resolução.
 */
const COVER_ASPECT = 16 / 11; // igual ao `aspect-16/11` do ProjectCard
const COVER_W = 1000;
const COVER_H = Math.round(COVER_W / COVER_ASPECT);

/**
 * `product` é o retângulo da peça. Onde o texto gravado fica ao lado
 * do produto, basta começar o retângulo depois dele. Onde texto e
 * produto se sobrepõem — o cartão de visita é tilted e passa por
 * baixo da legenda —, `hide` lista as áreas de texto que são
 * dissolvidas antes do recorte.
 *
 * @type {{slug:string,product:{l:number,t:number,w:number,h:number},hide?:{l:number,t:number,w:number,h:number}[]}[]}
 */
const NFC_ART = [
  {
    // Texto à esquerda termina em x≈0.48; a placa começa logo depois.
    slug: 'placa-google',
    product: { l: 0.49, t: 0.17, w: 0.48, h: 0.6 },
  },
  {
    // A palavra "Instagram" do título passa por cima da placa até
    // y≈0.34; o quadro começa logo abaixo dela.
    slug: 'placa-instagram',
    product: { l: 0.45, t: 0.345, w: 0.48, h: 0.46 },
  },
  {
    // O cartão atravessa a faixa da legenda: dissolver antes de cortar.
    slug: 'cartao-visita',
    product: { l: 0.11, t: 0.29, w: 0.79, h: 0.52 },
    hide: [{ l: 0.02, t: 0.22, w: 0.58, h: 0.23 }],
  },
  { slug: 'cardapio-digital', product: { l: 0.09, t: 0.35, w: 0.79, h: 0.5 } },
  {
    slug: 'solucoes-personalizadas',
    product: { l: 0.07, t: 0.4, w: 0.87, h: 0.43 },
  },
];

/**
 * As artes dos projetos CONCEITUAIS vêm como cartões inteiros: já
 * trazem o selo "Conceito", a categoria, o título, o resumo e o botão
 * "Ver detalhes" gravados. O card do site desenha tudo isso de novo,
 * então aproveitamos só a ilustração do topo — o mockup de navegador,
 * celular ou brandboard. Daí existir apenas a capa aqui, sem a versão
 * inteira que as peças NFC têm.
 */
const CONCEPT_ART = [
  {
    slug: 'site-institucional',
    product: { l: 0.1, t: 0.135, w: 0.79, h: 0.43 },
  },
  { slug: 'loja-virtual', product: { l: 0.17, t: 0.085, w: 0.66, h: 0.54 } },
  {
    slug: 'identidade-visual',
    product: { l: 0.08, t: 0.135, w: 0.85, h: 0.44 },
  },
  { slug: 'landing-page', product: { l: 0.11, t: 0.145, w: 0.8, h: 0.43 } },
  /* Brandboard. Diferente das outras artes conceituais, aqui o selo
     "Conceito" gravado invade a faixa do painel do logotipo: ele
     termina em y≈0.082, enquanto o painel começa em y≈0.080. Cortar
     pela esquerda não resolvia (o selo vai até x≈0.32, bem dentro do
     painel), então o corte é por cima — `t` entra 3 px DEPOIS do topo
     do painel. Perde-se um fio da moldura luminosa e, em troca, não
     sobra nenhum resto dourado no topo, que o card redesenharia logo
     acima com o seu próprio selo. */
  {
    slug: 'reposicionamento',
    product: { l: 0.162, t: 0.0835, w: 0.701, h: 0.3715 },
  },
];

/** @type {{from:string,to:string,width?:number,quality?:number,dir?:string}[]} */
const JOBS = [
  // ── Imagens de cena (fotográficas) ───────────────────────────────
  {
    from: 'Imagem do ChatGPT 2 de dez. de 2026, 21_01_37-1.png',
    to: 'hero-lampada-holografica.webp',
    width: 2000,
    quality: 82,
    eraseWatermark: true,
  },
  {
    from: 'Imagem do ChatGPT 2 de dez. de 2026, 21_01_39-3.png',
    to: 'nfc-aproximacao.webp',
    width: 1800,
    quality: 82,
  },
  {
    from: 'Identidade futurista NEW WRLD em azul elétrico.png',
    to: 'brandboard.webp',
    width: 1800,
    quality: 80,
  },
  {
    from: 'Identidade futurista NEW WRLD em azul elétrico - Copia.png',
    to: 'lampada-chama-vertical.webp',
    width: 900,
    quality: 84,
  },

  /* ── Logos ───────────────────────────────────────────────────────
     Transparência preservada e recorte justo. As larguras são
     deliberadamente modestas: o lockup aparece com ~70 px de largura
     no cabeçalho e o símbolo com ~28 px, então 800/420 px já cobrem
     telas de densidade 3×, sem carregar 170 kB para desenhar 32 px. */
  {
    from: 'Logo de chama e lâmpada NEW WRLD.webp',
    to: 'logo-lockup.webp',
    width: 800,
    quality: 86,
    trim: true,
  },
  {
    from: 'Logotipo futurista NEW WRLD com chama luminosa.webp',
    to: 'logo-lockup-alt.webp',
    width: 800,
    quality: 86,
    trim: true,
  },
  {
    from: 'Lâmpada de Chama Neon Azul e Prateada.webp',
    to: 'simbolo-lampada.webp',
    width: 420,
    quality: 88,
    trim: true,
  },

  /* ── Artes de produto NFC ────────────────────────────────────────
     Geradas em pares a partir de NFC_ART: a arte inteira para a
     galeria e o recorte do produto para a capa do card. */
  ...NFC_ART.flatMap((art) => [
    {
      from: `nfc-${art.slug}.webp`,
      to: `nfc-art-${art.slug}.webp`,
      width: 1000,
      quality: 80,
    },
    {
      from: `nfc-${art.slug}.webp`,
      to: `nfc-cover-${art.slug}.webp`,
      quality: 82,
      compose: art.product,
      hide: art.hide,
    },
  ]),

  /* ── Capas dos projetos conceituais ──────────────────────────── */
  ...CONCEPT_ART.map((art) => ({
    from: `conceito-${art.slug}.webp`,
    to: `conceito-cover-${art.slug}.webp`,
    quality: 82,
    compose: art.product,
  })),
];

/**
 * Máscara retangular de bordas suaves, desenhada em SVG.
 *
 * O desfoque vai no próprio SVG (`feGaussianBlur`) e não encadeado no
 * sharp: o sharp executa as operações em ordem fixa e aplicaria o
 * `.blur()` ANTES do composite, devolvendo uma borda dura — a mesma
 * armadilha documentada em `eraseHeroWatermark`.
 */
function softMask(width, height, feather) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
       <defs>
         <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
           <feGaussianBlur stdDeviation="${(feather / 2).toFixed(2)}"/>
         </filter>
       </defs>
       <rect x="${feather}" y="${feather}"
             width="${width - feather * 2}" height="${height - feather * 2}"
             fill="#fff" filter="url(#soft)"/>
     </svg>`,
  );
}

/**
 * Monta a capa 16:11 do card: produto inteiro sobre o fundo borrado
 * da própria arte. Ver o comentário de NFC_ART para o porquê.
 */
/**
 * Dissolve faixas de texto gravado: desfoca e escurece a área no
 * lugar, com as bordas esmaecidas. O fundo dessas artes é quase
 * preto, então a mancha resultante lê como sombra, não como remendo.
 */
async function dissolveText(input, rects, width, height) {
  let base = input;

  for (const r of rects) {
    const rect = {
      left: Math.round(r.l * width),
      top: Math.round(r.t * height),
      width: Math.round(r.w * width),
      height: Math.round(r.h * height),
    };

    const patch = await sharp(base)
      .extract(rect)
      .blur(34)
      .modulate({ brightness: 0.5 })
      .png()
      .toBuffer();

    /* Esmaecimento curto de propósito: quanto maior, menor a área que
       de fato é dissolvida, e a legenda volta a aparecer nas pontas. */
    const feather = Math.round(Math.min(rect.width, rect.height) * 0.16);
    const feathered = await sharp(patch)
      .composite([
        { input: softMask(rect.width, rect.height, feather), blend: 'dest-in' },
      ])
      .png()
      .toBuffer();

    base = await sharp(base)
      .composite([{ input: feathered, left: rect.left, top: rect.top }])
      .png()
      .toBuffer();
  }

  return base;
}

async function composeNfcCover(source, box, hide) {
  const meta = await sharp(source).metadata();
  const input = hide
    ? await dissolveText(source, hide, meta.width, meta.height)
    : source;

  /* O fundo é ampliado 1,3× antes de ser recortado no centro: assim o
     título gravado na arte sai parcialmente do quadro e o que resta
     entra maior, onde o desfoque o dissolve de vez. Só desfocar não
     bastava — as letras do título são grandes e sobreviviam a um blur
     que já borrava o resto da cena. */
  const bgScale = 1.3;
  const wide = await sharp(input)
    .resize({
      width: Math.round(COVER_W * bgScale),
      height: Math.round(COVER_H * bgScale),
      fit: 'cover',
      position: 'centre',
    })
    .blur(46)
    .modulate({ brightness: 0.5 })
    .toBuffer();

  const background = await sharp(wide)
    .extract({
      left: Math.round((COVER_W * bgScale - COVER_W) / 2),
      top: Math.round((COVER_H * bgScale - COVER_H) / 2),
      width: COVER_W,
      height: COVER_H,
    })
    .toBuffer();

  /* `fit: 'inside'` garante que a peça entre inteira: a folga de 8%
     na largura e 6% na altura evita que ela encoste na moldura do
     card, onde a borda esmaecida ficaria visível. */
  const product = await sharp(input)
    .extract({
      left: Math.round(box.l * meta.width),
      top: Math.round(box.t * meta.height),
      width: Math.round(box.w * meta.width),
      height: Math.round(box.h * meta.height),
    })
    .resize({
      width: Math.round(COVER_W * 0.84),
      height: Math.round(COVER_H * 0.88),
      fit: 'inside',
    })
    .png()
    .toBuffer();

  const { width: pw, height: ph } = await sharp(product).metadata();

  const feathered = await sharp(product)
    .composite([
      {
        input: softMask(pw, ph, Math.round(Math.min(pw, ph) * 0.07)),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  return sharp(background)
    .composite([
      {
        input: feathered,
        left: Math.round((COVER_W - pw) / 2),
        top: Math.round((COVER_H - ph) / 2),
      },
    ])
    .png()
    .toBuffer();
}

/** Versões reduzidas usadas como placeholder de carregamento (LQIP). */
const LQIP = ['hero-lampada-holografica.webp', 'nfc-aproximacao.webp'];

/**
 * A render do hero traz o logotipo gravado no canto superior esquerdo,
 * exatamente onde fica o logo do cabeçalho — os dois se sobrepõem.
 *
 * Em vez de recortar a imagem (o que custaria o espaço negativo
 * reservado ao título), apagamos a marca gravada: copiamos um trecho
 * limpo do mesmo fundo, logo abaixo dela, suavizamos e colamos por
 * cima com as bordas esmaecidas. A área é um degradê liso, então a
 * emenda não aparece.
 */
const HERO_LOGO_PATCH = {
  source: { left: 0, top: 235, width: 520, height: 300 },
  target: { left: 0, top: 0 },
  /* Esmaecimento largo: o fundo é um degradê liso, então a emenda
     só desaparece se a transição for bem mais longa que a diferença
     de luminosidade entre a origem e o destino do trecho copiado. */
  feather: 90,
};

async function eraseHeroWatermark(input) {
  const { source, target, feather } = HERO_LOGO_PATCH;

  const patch = await sharp(input).extract(source).blur(6).png().toBuffer();

  /* Máscara do remendo, desenhada direto em SVG.
     O trecho é ancorado no canto (0,0) da imagem, então as bordas
     esquerda e superior ficam opacas — não há o que mesclar fora do
     quadro. Só direita e base esmaecem, cada uma com seu degradê.

     O degradê vai no próprio SVG, e não via `.blur()` encadeado: o
     sharp executa as operações em ordem fixa, aplicando o blur ANTES
     do composite, o que deixaria a máscara com borda dura. */
  const { width: w, height: h } = source;
  const stopX = ((w - feather) / w).toFixed(4);
  const stopY = ((h - feather) / h).toFixed(4);

  const maskSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
       <defs>
         <linearGradient id="gx" x1="0" y1="0" x2="1" y2="0">
           <stop offset="0" stop-color="#fff" stop-opacity="1"/>
           <stop offset="${stopX}" stop-color="#fff" stop-opacity="1"/>
           <stop offset="1" stop-color="#fff" stop-opacity="0"/>
         </linearGradient>
         <linearGradient id="gy" x1="0" y1="0" x2="0" y2="1">
           <stop offset="0" stop-color="#fff" stop-opacity="1"/>
           <stop offset="${stopY}" stop-color="#fff" stop-opacity="1"/>
           <stop offset="1" stop-color="#fff" stop-opacity="0"/>
         </linearGradient>
         <mask id="fade">
           <rect width="${w}" height="${h}" fill="url(#gy)"/>
         </mask>
       </defs>
       <rect width="${w}" height="${h}" fill="url(#gx)" mask="url(#fade)"/>
     </svg>`,
  );

  const feathered = await sharp(patch)
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();

  return sharp(input)
    .composite([{ input: feathered, left: target.left, top: target.top }])
    .png()
    .toBuffer();
}

async function run() {
  await mkdir(OUT, { recursive: true });
  await mkdir(PUB, { recursive: true });

  for (const job of JOBS) {
    let input = join(SRC, job.from);
    if (job.eraseWatermark) input = await eraseHeroWatermark(input);
    if (job.compose) input = await composeNfcCover(input, job.compose, job.hide);

    const output = join(OUT, job.to);
    const img = sharp(input).rotate();
    // `trim` remove a moldura transparente das artes de logo para que o
    // alinhamento no layout dependa só do CSS, nunca do padding do arquivo.
    if (job.trim) img.trim({ threshold: 2 });
    if (job.width) img.resize({ width: job.width, withoutEnlargement: true });
    const info = await img
      .webp({ quality: job.quality ?? 82, effort: 6, alphaQuality: 100 })
      .toFile(output);
    console.log(
      `✓ ${job.to.padEnd(34)} ${String(info.width).padStart(5)}×${String(info.height).padEnd(5)} ${(info.size / 1024).toFixed(0)} kB`,
    );
  }

  // Placeholders de baixa resolução, embutidos como data-URI.
  const lqip = {};
  for (const name of LQIP) {
    const buf = await sharp(join(OUT, name))
      .resize({ width: 24 })
      .webp({ quality: 40 })
      .toBuffer();
    lqip[name] = `data:image/webp;base64,${buf.toString('base64')}`;
  }
  await writeFile(
    join(ROOT, 'src', 'assets', 'lqip.json'),
    JSON.stringify(lqip, null, 2),
    'utf8',
  );
  console.log('✓ lqip.json');

  // ── Favicons / ícones de aplicativo a partir do símbolo ──────────
  const symbol = join(OUT, 'simbolo-lampada.webp');
  const padded = (size, pad) =>
    sharp(symbol)
      .resize({
        width: Math.round(size * pad),
        height: Math.round(size * pad),
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .extend({
        top: Math.round((size * (1 - pad)) / 2),
        bottom: Math.round((size * (1 - pad)) / 2),
        left: Math.round((size * (1 - pad)) / 2),
        right: Math.round((size * (1 - pad)) / 2),
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      });

  await padded(512, 0.84).png().toFile(join(PUB, 'favicon-512.png'));
  await padded(192, 0.84).png().toFile(join(PUB, 'favicon-192.png'));
  await padded(180, 0.8)
    .flatten({ background: '#05070A' })
    .png()
    .toFile(join(PUB, 'apple-touch-icon.png'));
  console.log('✓ favicons');

  // ── Imagem Open Graph (1200×630) ─────────────────────────────────
  await sharp(join(SRC, 'Imagem do ChatGPT 2 de dez. de 2026, 21_01_37-1.png'))
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(PUB, 'og-image.jpg'));
  console.log('✓ og-image.jpg');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
