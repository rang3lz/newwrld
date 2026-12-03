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
];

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
    const input = job.eraseWatermark
      ? await eraseHeroWatermark(join(SRC, job.from))
      : join(SRC, job.from);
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
