/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD — PEDIDO DE CERTIFICADO PARA A APPLE WALLET
 * ══════════════════════════════════════════════════════════════════
 *
 *  Gera o par de chaves e o CSR (Certificate Signing Request) que a
 *  Apple pede para emitir o certificado do Pass Type ID.
 *
 *  Existe para que NÃO seja preciso um Mac: o passo que normalmente
 *  se faz no Keychain Access ("Request a Certificate From a
 *  Certificate Authority") acontece aqui, em JavaScript puro, sem
 *  OpenSSL instalado.
 *
 *      npm run wallet:csr
 *      npm run wallet:csr -- --email=outro@dominio.com
 *      npm run wallet:csr -- --reuse-key      (renovação anual)
 *
 *  Produz dentro de `wallet/certificates/`:
 *
 *      private-key.pem                  ← a chave privada. NUNCA saia
 *                                         desta máquina nem entre no
 *                                         Git. Perdeu, perdeu: é
 *                                         preciso refazer tudo.
 *      CertificateSigningRequest.certSigningRequest
 *                                       ← é este arquivo que sobe no
 *                                         portal da Apple.
 *
 *  O que fazer com eles: `wallet/README.md`, passo 3.
 * ══════════════════════════════════════════════════════════════════
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import forge from 'node-forge';

import { site, contact } from '../src/config/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const certDir = resolve(root, 'wallet/certificates');

const keyPath = resolve(certDir, 'private-key.pem');
const csrPath = resolve(certDir, 'CertificateSigningRequest.certSigningRequest');

/* ─── Argumentos ─────────────────────────────────────────────────── */

const args = new Map(
  process.argv
    .slice(2)
    .filter((arg) => arg.startsWith('--'))
    .map((arg) => {
      const [key, ...rest] = arg.slice(2).split('=');
      return [key, rest.join('=') || 'true'];
    }),
);

const email = args.get('email') || contact.email;
const commonName = args.get('nome') || `${site.legalName} Pass Type ID`;
const country = (args.get('pais') || 'BR').toUpperCase();
const force = args.has('force');
const reuseKey = args.has('reuse-key');

if (!email) {
  console.error(
    '✖  Sem e-mail. Preencha `contact.email` em src/config/site.ts ou\n' +
      '   passe --email=voce@dominio.com. A Apple vincula o certificado\n' +
      '   ao e-mail do pedido.',
  );
  process.exit(1);
}

/* ─── Proteção da chave existente ────────────────────────────────── */

if (reuseKey && !existsSync(keyPath)) {
  console.error(
    `✖  --reuse-key pede uma chave existente, e não há nenhuma em:\n` +
      `   ${keyPath}\n\n` +
      '   Rode `npm run wallet:csr` sem a opção para criar a primeira.',
  );
  process.exit(1);
}

/* Regerar a chave invalida silenciosamente o certificado já emitido:
   ele só assina junto com a chave que originou o CSR. Por isso o
   script se recusa a sobrescrever sem --force. */
if (existsSync(keyPath) && !reuseKey && !force) {
  console.error(
    `✖  Já existe uma chave privada em:\n   ${keyPath}\n\n` +
      '   Gerar outra INVALIDA o certificado que a Apple já emitiu para\n' +
      '   a chave atual — o cartão pararia de assinar.\n\n' +
      '   Para RENOVAR o certificado anual, use a mesma chave:\n' +
      '       npm run wallet:csr -- --reuse-key\n\n' +
      '   Para trocar mesmo a chave (comprometida, por exemplo), repita\n' +
      '   com --force e emita um certificado novo no portal.',
  );
  process.exit(1);
}

/* ─── Geração ────────────────────────────────────────────────────── */

mkdirSync(certDir, { recursive: true });

/* Na renovação a chave é a MESMA: só o certificado vence, e a Apple
   emite o novo a partir de um CSR qualquer assinado por ela. Trocar a
   chave sem precisar só dá trabalho — e invalida o certificado atual
   antes da hora. */
let keys;

if (reuseKey) {
  console.log('   Reaproveitando a chave privada existente…');
  const privateKey = forge.pki.privateKeyFromPem(readFileSync(keyPath, 'utf8'));
  keys = {
    privateKey,
    publicKey: forge.pki.setRsaPublicKey(privateKey.n, privateKey.e),
  };
} else {
  console.log('   Gerando par de chaves RSA de 2048 bits… (alguns segundos)');
  keys = forge.pki.rsa.generateKeyPair({ bits: 2048, e: 0x10001 });
}

const csr = forge.pki.createCertificationRequest();
csr.publicKey = keys.publicKey;
csr.setSubject([
  { name: 'commonName', value: commonName },
  { name: 'emailAddress', value: email },
  { name: 'countryName', value: country },
]);
csr.sign(keys.privateKey, forge.md.sha256.create());

/* Na renovação o arquivo da chave não é tocado: reescrevê-lo só criaria
   a chance de corromper o único arquivo insubstituível desta pasta. */
if (!reuseKey) {
  writeFileSync(keyPath, forge.pki.privateKeyToPem(keys.privateKey), 'utf8');
}
writeFileSync(csrPath, forge.pki.certificationRequestToPem(csr), 'utf8');

/* ─── Relatório ──────────────────────────────────────────────────── */

console.log(`
✔  Pedido de certificado criado.

   Chave privada  →  wallet/certificates/private-key.pem
   Pedido (CSR)   →  wallet/certificates/CertificateSigningRequest.certSigningRequest

   Titular: ${commonName}
   E-mail:  ${email}
   País:    ${country}

   Próximo passo (portal da Apple):

     1. developer.apple.com → Certificates, Identifiers & Profiles
     2. Identifiers → + → Pass Type IDs → crie o ID
        (ex.: pass.app.vercel.new-wrld.cartao) e copie-o para
        \`apple.passTypeIdentifier\` em wallet/pass.config.mjs
     3. Certificates → + → Pass Type ID Certificate → escolha o ID
        criado → envie o arquivo .certSigningRequest acima
     4. Baixe o .cer gerado e salve como
        wallet/certificates/pass.cer
     5. Baixe o intermediário "Worldwide Developer Relations — G4" em
        https://www.apple.com/certificateauthority/ e salve como
        wallet/certificates/AppleWWDRCAG4.cer
     6. npm run wallet

   ⚠️  A chave privada não entra no Git e não se recupera. Guarde uma
      cópia em local seguro (gerenciador de senhas da empresa).
`);
