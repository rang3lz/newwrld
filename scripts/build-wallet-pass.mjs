/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — GERADOR DO CARTÃO DA APPLE WALLET
 * ══════════════════════════════════════════════════════════════════
 *
 *      npm run wallet            gera o cartão completo
 *      npm run wallet:preview    só a prévia em PNG (sem certificado)
 *
 *  O que ele faz, nesta ordem:
 *
 *    1. Converte as imagens da marca para os tamanhos que a Apple
 *       exige (ícone e logo, em 1x, 2x e 3x).
 *    2. Escreve o `pass.json` a partir de `wallet/pass.config.mjs` e
 *       de `src/config/site.ts`.
 *    3. Calcula o `manifest.json` — o SHA-1 de cada arquivo.
 *    4. Assina o manifesto (PKCS#7 destacado) com o certificado do
 *       Pass Type ID. É a assinatura que faz o iPhone aceitar o
 *       cartão; sem ela o arquivo não instala, por mais correto que
 *       esteja o conteúdo.
 *    5. Compacta tudo em `.pkpass` — um ZIP com os arquivos na raiz.
 *    6. Renderiza uma prévia em PNG, para conferir o visual sem
 *       precisar instalar.
 *
 *  Sem certificado o script NÃO falha: ele para no passo 3, grava a
 *  pasta `.pass` e a prévia, e lista o que falta. Assim dá para ver o
 *  cartão antes de assinar a conta do Apple Developer Program.
 *
 *  Por que não há dependência de OpenSSL nem de Mac: a assinatura e o
 *  ZIP são feitos aqui mesmo, com `node-forge` e `zlib`.
 * ══════════════════════════════════════════════════════════════════
 */

import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

import forge from 'node-forge';
import sharp from 'sharp';

import {
  apple,
  backFields,
  card,
  certificates,
  holder,
} from '../wallet/pass.config.mjs';
import { contact, site, social } from '../src/config/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const walletDir = resolve(root, 'wallet');
const buildDir = resolve(walletDir, 'build');
const passDir = resolve(buildDir, 'new-wrld.pass');
const imagesDir = resolve(root, 'src/assets/images');

const onlyPreview = process.argv.includes('--preview');

/* ═══════════════════════════════════════════════════════════════════
   1. IMAGENS
   ═══════════════════════════════════════════════════════════════════

   A Apple mede as imagens em PONTOS; os arquivos @2x e @3x são os
   mesmos pontos em telas de maior densidade. Faltando o ícone, o pass
   não instala — é o único obrigatório.

     icon   29 × 29 pt   aparece na notificação e na lista da carteira
     logo  160 × 50 pt   canto superior esquerdo do cartão

   O ícone ganha fundo grafite sólido de propósito: o símbolo é claro
   e, com fundo transparente, sumiria sobre o branco da tela de
   bloqueio no modo claro.
   ═══════════════════════════════════════════════════════════════════ */

const BRAND_BG = { r: 5, g: 7, b: 10, alpha: 1 };
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

async function buildImages() {
  const symbol = resolve(imagesDir, 'simbolo-lampada.webp');
  const lockup = resolve(imagesDir, 'logo-lockup.webp');

  for (const file of [symbol, lockup]) {
    if (!existsSync(file)) {
      throw new Error(
        `Imagem da marca não encontrada: ${file}\n` +
          '   O gerador parte dos arquivos em src/assets/images — se o ' +
          'nome mudou, atualize-o aqui.',
      );
    }
  }

  const written = [];

  /* Ícone — símbolo centralizado com folga, sobre o grafite. */
  for (const [suffix, size] of [
    ['', 29],
    ['@2x', 58],
    ['@3x', 87],
  ]) {
    const inner = Math.round(size * 0.84);
    const top = Math.floor((size - inner) / 2);
    const left = Math.floor((size - inner) / 2);

    const buffer = await sharp(symbol)
      .resize(inner, inner, { fit: 'contain', background: TRANSPARENT })
      .extend({
        top,
        left,
        bottom: size - inner - top,
        right: size - inner - left,
        background: BRAND_BG,
      })
      .flatten({ background: BRAND_BG })
      .png({ compressionLevel: 9 })
      .toBuffer();

    const name = `icon${suffix}.png`;
    writeFileSync(resolve(passDir, name), buffer);
    written.push(name);
  }

  /* Logo — lockup inteiro, fundo transparente (o cartão já é escuro). */
  for (const [suffix, width, height] of [
    ['', 160, 50],
    ['@2x', 320, 100],
    ['@3x', 480, 150],
  ]) {
    const buffer = await sharp(lockup)
      .resize(width, height, { fit: 'contain', background: TRANSPARENT })
      .png({ compressionLevel: 9 })
      .toBuffer();

    const name = `logo${suffix}.png`;
    writeFileSync(resolve(passDir, name), buffer);
    written.push(name);
  }

  return written;
}

/* ═══════════════════════════════════════════════════════════════════
   2. pass.json
   ═══════════════════════════════════════════════════════════════════

   `storeCard` é o tipo "cartão de fidelidade" da carteira: ele fica na
   pilha de cartões, abre em tela cheia com o código no rodapé e não
   expira nem some depois de uma data — ao contrário de `eventTicket`
   ou `boardingPass`, que o iOS arquiva sozinho depois do evento.
   ═══════════════════════════════════════════════════════════════════ */

/** Remove os campos sem valor: campo vazio no pass.json vira linha em
    branco no cartão, com rótulo e tudo. */
function fields(list) {
  return list
    .filter((field) => field && String(field.value || '').trim() !== '')
    .map(({ key, label, value }) => ({ key, label, value }));
}

function buildPassJson() {
  const whatsappDisplay = holder.whatsapp
    ? holder.whatsappDisplay
    : contact.whatsapp;

  const pass = {
    formatVersion: 1,
    passTypeIdentifier: apple.passTypeIdentifier,
    teamIdentifier: apple.teamIdentifier,
    organizationName: apple.organizationName,
    serialNumber: card.serialNumber,
    description: card.description,

    backgroundColor: card.backgroundColor,
    foregroundColor: card.foregroundColor,
    labelColor: card.labelColor,

    /* O cartão existe para ser mostrado e compartilhado — não faz
       sentido bloquear o compartilhamento. */
    sharingProhibited: false,

    storeCard: {
      headerFields: fields([
        { key: 'tipo', label: card.headerLabel, value: card.headerValue },
      ]),

      primaryFields: fields([
        { key: 'titular', label: 'TITULAR', value: holder.name },
      ]),

      secondaryFields: fields([
        { key: 'funcao', label: 'FUNÇÃO', value: holder.role },
        { key: 'whatsapp', label: 'WHATSAPP', value: whatsappDisplay },
      ]),

      auxiliaryFields: fields([
        {
          key: 'instagram',
          label: 'INSTAGRAM',
          value: social.instagram ? '@newwrld.ofc' : '',
        },
        {
          key: 'local',
          label: 'ATENDIMENTO',
          value: contact.locationOnsite,
        },
      ]),

      /* No verso, `attributedValue` é o que torna o valor tocável no
         iOS; `value` continua obrigatório como texto puro, para o
         VoiceOver e para quando o iOS decide não renderizar o HTML. */
      backFields: backFields()
        .filter((field) => String(field.value || '').trim() !== '')
        .map((field) => {
          const entry = {
            key: field.key,
            label: field.label,
            value: field.value,
          };
          if (field.link) {
            entry.attributedValue = `<a href="${field.link}">${field.value}</a>`;
          }
          return entry;
        }),
    },

    barcodes: [
      {
        format: 'PKBarcodeFormatQR',
        message: card.qrTarget,
        /* A Apple documenta iso-8859-1 para QR; é o que os leitores
           de câmera esperam e cobre a URL inteira. */
        messageEncoding: 'iso-8859-1',
        altText: card.qrAltText,
      },
    ],
  };

  const json = `${JSON.stringify(pass, null, 2)}\n`;
  writeFileSync(resolve(passDir, 'pass.json'), json, 'utf8');
  return pass;
}

/* ═══════════════════════════════════════════════════════════════════
   3. manifest.json — SHA-1 de cada arquivo do pass
   ═══════════════════════════════════════════════════════════════════ */

function buildManifest(files) {
  const manifest = {};
  for (const name of files) {
    const data = readFileSync(resolve(passDir, name));
    manifest[name] = createHash('sha1').update(data).digest('hex');
  }

  const json = `${JSON.stringify(manifest, null, 2)}\n`;
  writeFileSync(resolve(passDir, 'manifest.json'), json, 'utf8');
  return Buffer.from(json, 'utf8');
}

/* ═══════════════════════════════════════════════════════════════════
   4. ASSINATURA — PKCS#7 destacado sobre o manifesto
   ═══════════════════════════════════════════════════════════════════ */

/** Lê um certificado em PEM (texto) ou DER (binário, como vem da Apple). */
function readCertificate(path) {
  const data = readFileSync(path);
  const head = data.subarray(0, 32).toString('ascii');

  if (head.includes('-----BEGIN')) {
    return forge.pki.certificateFromPem(data.toString('utf8'));
  }
  return forge.pki.certificateFromAsn1(
    forge.asn1.fromDer(forge.util.createBuffer(data.toString('binary'))),
  );
}

/** Abre um .p12 e devolve o certificado e a chave que combinam entre si. */
function readPkcs12(path, password) {
  const data = readFileSync(path);
  const p12 = forge.pkcs12.pkcs12FromAsn1(
    forge.asn1.fromDer(forge.util.createBuffer(data.toString('binary'))),
    password,
  );

  const keyBags = {
    ...p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag }),
    ...p12.getBags({ bagType: forge.pki.oids.keyBag }),
  };
  const key = Object.values(keyBags)
    .flat()
    .find((bag) => bag?.key)?.key;

  const certBags = p12.getBags({ bagType: forge.pki.oids.certBag })[
    forge.pki.oids.certBag
  ];

  if (!key || !certBags?.length) {
    throw new Error(
      'O arquivo .p12 não traz chave e certificado juntos. Reexporte do ' +
        'Keychain selecionando a CHAVE (que contém o certificado dentro).',
    );
  }

  /* Um .p12 costuma carregar a cadeia inteira. O certificado que
     assina é o que casa com a chave privada — comparar o módulo RSA
     é o jeito seguro de achá-lo, sem depender da ordem dos bags. */
  const certificate =
    certBags
      .map((bag) => bag.cert)
      .find((cert) => cert?.publicKey?.n?.equals(key.n)) ?? certBags[0].cert;

  return { certificate, key };
}

function sign(manifestBuffer) {
  const resolveIn = (relative) => resolve(walletDir, relative);

  const wwdrPath = resolveIn(certificates.wwdr);
  const missing = [];

  if (!existsSync(wwdrPath)) {
    missing.push(`${certificates.wwdr}  (intermediário da Apple)`);
  }

  let certificate;
  let key;

  if (certificates.pkcs12) {
    const p12Path = resolveIn(certificates.pkcs12);
    if (!existsSync(p12Path)) {
      missing.push(`${certificates.pkcs12}  (certificado .p12)`);
    } else {
      const password = process.env[certificates.pkcs12PasswordEnv] ?? '';
      ({ certificate, key } = readPkcs12(p12Path, password));
    }
  } else {
    const certPath = resolveIn(certificates.certificate);
    const keyPath = resolveIn(certificates.privateKey);

    if (!existsSync(certPath)) {
      missing.push(`${certificates.certificate}  (certificado da Apple)`);
    }
    if (!existsSync(keyPath)) {
      missing.push(
        `${certificates.privateKey}  (chave privada — npm run wallet:csr)`,
      );
    }
    if (!missing.length) {
      certificate = readCertificate(certPath);
      key = forge.pki.privateKeyFromPem(readFileSync(keyPath, 'utf8'));
    }
  }

  if (missing.length) return { missing };

  /* Validade do certificado: expirado, o iPhone recusa o cartão sem
     explicar por quê — melhor descobrir aqui. */
  const now = new Date();
  if (now > certificate.validity.notAfter) {
    throw new Error(
      `O certificado do Pass Type ID expirou em ` +
        `${certificate.validity.notAfter.toLocaleDateString('pt-BR')}. ` +
        'Emita outro no portal da Apple (a chave privada continua válida).',
    );
  }

  const p7 = forge.pkcs7.createSignedData();
  p7.content = forge.util.createBuffer(manifestBuffer.toString('binary'));
  p7.addCertificate(certificate);
  p7.addCertificate(readCertificate(wwdrPath));
  p7.addSigner({
    key,
    certificate,
    digestAlgorithm: forge.pki.oids.sha256,
    authenticatedAttributes: [
      { type: forge.pki.oids.contentType, value: forge.pki.oids.data },
      { type: forge.pki.oids.messageDigest },
      { type: forge.pki.oids.signingTime, value: now },
    ],
  });

  /* Destacada: a assinatura cobre o manifesto, mas não o embute — é o
     formato que a Apple exige no arquivo `signature`. */
  p7.sign({ detached: true });

  const der = forge.asn1.toDer(p7.toAsn1()).getBytes();
  const signature = Buffer.from(der, 'binary');
  writeFileSync(resolve(passDir, 'signature'), signature);

  return { certificate, expiresAt: certificate.validity.notAfter };
}

/* ═══════════════════════════════════════════════════════════════════
   5. ZIP — o .pkpass é um ZIP com os arquivos na RAIZ
   ═══════════════════════════════════════════════════════════════════

   Escrito à mão (uns 40 bytes de cabeçalho por arquivo) para não
   acrescentar uma dependência de compactação só por isto. Pasta
   dentro do ZIP faz o iOS recusar o pass, então não há entrada de
   diretório nenhuma aqui.
   ═══════════════════════════════════════════════════════════════════ */

const crcTable = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = -1;
  for (let i = 0; i < buffer.length; i += 1) {
    c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ -1) >>> 0;
}

function zip(entries) {
  const now = new Date();
  const dosTime =
    (now.getHours() << 11) |
    (now.getMinutes() << 5) |
    (Math.floor(now.getSeconds() / 2) & 0x1f);
  const dosDate =
    ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const { name, data } of entries) {
    const nameBuffer = Buffer.from(name, 'utf8');
    const compressed = deflateRawSync(data, { level: 9 });
    /* Se comprimir não ajudar (PNG já é comprimido), guarda cru. */
    const deflated = compressed.length < data.length;
    const payload = deflated ? compressed : data;
    const method = deflated ? 8 : 0;
    const checksum = crc32(data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // versão necessária
    local.writeUInt16LE(0, 6); // flags
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuffer.length, 26);
    local.writeUInt16LE(0, 28); // extra

    locals.push(local, nameBuffer, payload);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); // versão de origem
    central.writeUInt16LE(20, 6); // versão necessária
    central.writeUInt16LE(0, 8); // flags
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(payload.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuffer.length, 28);
    central.writeUInt16LE(0, 30); // extra
    central.writeUInt16LE(0, 32); // comentário
    central.writeUInt16LE(0, 34); // disco
    central.writeUInt16LE(0, 36); // atributos internos
    central.writeUInt32LE(0, 38); // atributos externos
    central.writeUInt32LE(offset, 42);

    centrals.push(central, nameBuffer);

    offset += local.length + nameBuffer.length + payload.length;
  }

  const centralBuffer = Buffer.concat(centrals);

  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4); // disco
  end.writeUInt16LE(0, 6); // disco do início do diretório
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBuffer.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20); // comentário

  return Buffer.concat([...locals, centralBuffer, end]);
}

/* ═══════════════════════════════════════════════════════════════════
   6. PRÉVIA EM PNG
   ═══════════════════════════════════════════════════════════════════

   Reproduz o layout do storeCard para conferir texto e hierarquia sem
   instalar nada. Não é um simulador: o iOS desenha cantos, sombra e
   tipografia com os recursos dele. Serve para ver o que cabe.
   ═══════════════════════════════════════════════════════════════════ */

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Corta no limite e sinaliza com reticências — o cartão é estreito. */
const clamp = (value, max) =>
  String(value).length > max ? `${String(value).slice(0, max - 1)}…` : value;

async function buildPreview(pass) {
  const W = 750;
  const H = 980;
  const FONT = "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif";

  const store = pass.storeCard;
  const row = (list, y) =>
    list
      .slice(0, 2)
      .map((field, index) => {
        const x = 48 + index * 340;
        return `
      <text x="${x}" y="${y}" font-family="${FONT}" font-size="19"
            font-weight="600" letter-spacing="1.6"
            fill="${card.labelColor}">${escapeXml(clamp(field.label, 18))}</text>
      <text x="${x}" y="${y + 36}" font-family="${FONT}" font-size="27"
            fill="${card.foregroundColor}">${escapeXml(clamp(field.value, 20))}</text>`;
      })
      .join('');

  const header = store.headerFields[0];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2563eb" stop-opacity="0.26"/>
      <stop offset="55%" stop-color="#0b3d91" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#05070a" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="card">
      <rect x="0" y="0" width="${W}" height="${H}" rx="46" ry="46"/>
    </clipPath>
  </defs>

  <g clip-path="url(#card)">
    <rect width="${W}" height="${H}" fill="${card.backgroundColor}"/>
    <rect width="${W}" height="420" fill="url(#glow)"/>
    ${
      header
        ? `<text x="${W - 48}" y="78" text-anchor="end" font-family="${FONT}"
             font-size="19" font-weight="600" letter-spacing="1.6"
             fill="${card.labelColor}">${escapeXml(header.label)}</text>
       <text x="${W - 48}" y="114" text-anchor="end" font-family="${FONT}"
             font-size="27" fill="${card.foregroundColor}">${escapeXml(header.value)}</text>`
        : ''
    }

    ${
      store.primaryFields[0]
        ? `<text x="48" y="268" font-family="${FONT}" font-size="20"
             font-weight="600" letter-spacing="2"
             fill="${card.labelColor}">${escapeXml(store.primaryFields[0].label)}</text>
       <text x="48" y="330" font-family="${FONT}" font-size="54"
             font-weight="700"
             fill="${card.foregroundColor}">${escapeXml(clamp(store.primaryFields[0].value, 22))}</text>`
        : ''
    }

    ${row(store.secondaryFields, 412)}
    ${row(store.auxiliaryFields, 512)}

    <rect x="48" y="580" width="${W - 96}" height="1" fill="#1d2733"/>

    <rect x="${(W - 300) / 2}" y="622" width="300" height="300" rx="24"
          fill="#ffffff"/>
    <text x="${W / 2}" y="958" text-anchor="middle" font-family="${FONT}"
          font-size="20" fill="#64748b">${escapeXml(card.qrAltText)}</text>
  </g>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="46" ry="46"
        fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="2"/>
</svg>`;

  const composites = [];

  /* Logo da marca, no mesmo lugar em que o iOS o desenha. */
  const logo = await sharp(resolve(imagesDir, 'logo-lockup.webp'))
    .resize(300, 94, { fit: 'contain', background: TRANSPARENT })
    .png()
    .toBuffer();
  composites.push({ input: logo, top: 44, left: 48 });

  /* O QR da prévia é o arquivo já gerado para a página de links. Se o
     destino do cartão mudou, ele deixa de corresponder — melhor não
     mostrar QR nenhum do que mostrar um que leva a outro lugar. */
  const qrFile = resolve(root, 'qrcode/qrcode-links.png');
  const qrMatchesTarget = card.qrTarget === `${site.url}/links`;

  if (existsSync(qrFile) && qrMatchesTarget) {
    const qr = await sharp(qrFile)
      .flatten({ background: '#ffffff' })
      .resize(264, 264)
      .png()
      .toBuffer();
    composites.push({ input: qr, top: 640, left: Math.round((W - 264) / 2) });
  }

  const out = resolve(buildDir, 'preview-cartao.png');
  await sharp(Buffer.from(svg)).composite(composites).png().toFile(out);

  return { path: out, qrRendered: composites.length > 1 };
}

/* ═══════════════════════════════════════════════════════════════════
   EXECUÇÃO
   ═══════════════════════════════════════════════════════════════════ */

rmSync(buildDir, { recursive: true, force: true });
mkdirSync(passDir, { recursive: true });

const images = await buildImages();
const pass = buildPassJson();
const preview = await buildPreview(pass);

if (onlyPreview) {
  console.log(`
✔  Prévia gerada.

   ${preview.path}
`);
  process.exit(0);
}

/* Identificadores em branco geram um pass que instala em lugar nenhum:
   é melhor avisar antes de assinar do que entregar um arquivo morto. */
const identifiersMissing = [
  !apple.passTypeIdentifier && 'apple.passTypeIdentifier',
  !apple.teamIdentifier && 'apple.teamIdentifier',
].filter(Boolean);

const manifest = buildManifest([...images, 'pass.json']);

let signed = null;
let signatureMissing = [];

if (!identifiersMissing.length) {
  const result = sign(manifest);
  if (result.missing) {
    signatureMissing = result.missing;
  } else {
    signed = result;
  }
}

if (signed) {
  const files = [...images, 'pass.json', 'manifest.json', 'signature'].map(
    (name) => ({ name, data: readFileSync(resolve(passDir, name)) }),
  );

  const pkpass = resolve(buildDir, 'new-wrld.pkpass');
  writeFileSync(pkpass, zip(files));

  console.log(`
✔  Cartão assinado e empacotado.

   Arquivo  →  ${pkpass}
   Prévia   →  ${preview.path}
   Serial   →  ${card.serialNumber}
   Certificado válido até ${signed.expiresAt.toLocaleDateString('pt-BR')}

   Para instalar no seu iPhone: envie o .pkpass por AirDrop, e-mail ou
   WhatsApp e toque nele. O iOS abre a tela "Adicionar à Carteira".

   Para distribuir pelo site: copie o arquivo para public/ e publique —
   o vercel.json já serve .pkpass com o tipo que o Safari reconhece.
`);
} else {
  const faltando = [
    ...identifiersMissing.map(
      (field) => `${field}  (preencha em wallet/pass.config.mjs)`,
    ),
    ...signatureMissing,
  ];

  console.log(`
⚠  Cartão montado, mas NÃO assinado — ele ainda não instala no iPhone.

   Prévia          →  ${preview.path}
   Conteúdo bruto  →  ${passDir}
${preview.qrRendered ? '' : '\n   (a prévia saiu sem QR: o destino em card.qrTarget mudou e o\n    arquivo em qrcode/ não corresponde mais a ele)\n'}
   Falta:

${faltando.map((item) => `     • ${item}`).join('\n')}

   O passo a passo de cada item está em wallet/README.md.
`);
}
