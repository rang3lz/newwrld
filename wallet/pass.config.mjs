/**
 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
 *  NEW WRLD â€” CARTÃƒO DA APPLE WALLET (cartÃ£o de fidelidade digital)
 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
 *
 *  Este Ã© o ÃšNICO arquivo que precisa ser editado para mudar o que
 *  aparece no cartÃ£o da carteira do iPhone: titular, identificadores
 *  da Apple, destino do QR Code e cores.
 *
 *  Os dados DA EMPRESA (e-mail, WhatsApp, Instagram, horÃ¡rio, praÃ§a)
 *  nÃ£o sÃ£o repetidos aqui: vÃªm de `src/config/site.ts`, a mesma fonte
 *  que o site usa. Mudou lÃ¡, muda no cartÃ£o na prÃ³xima geraÃ§Ã£o.
 *
 *  âš ï¸  CAMPOS VAZIOS SÃƒO INTENCIONAIS.
 *      Nenhum nome, cargo ou nÃºmero foi inventado. Campo vazio nÃ£o
 *      quebra nada: a linha correspondente simplesmente nÃ£o entra no
 *      cartÃ£o â€” exceto os dois identificadores da Apple, sem os quais
 *      o pass nÃ£o pode ser assinado (o script avisa e para).
 *
 *  Passo a passo completo: veja `wallet/README.md`.
 * â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
 */

import { site, contact, social } from '../src/config/site.ts';

/**
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *  IDENTIFICADORES DA APPLE
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *
 *  Os dois valores abaixo saem da conta do Apple Developer Program e
 *  precisam bater EXATAMENTE com o certificado usado na assinatura â€”
 *  Ã© assim que o iPhone confere que o cartÃ£o Ã© mesmo da NEW WRLD.
 *  Se nÃ£o baterem, o pass atÃ© Ã© gerado, mas o iOS recusa a instalaÃ§Ã£o
 *  sem dizer o motivo.
 */
export const apple = {
  /**
   * Pass Type ID criado em developer.apple.com â†’ Identifiers.
   * Formato: 'pass.' + domÃ­nio invertido.
   * Ex.: 'pass.app.vercel.new-wrld.cartao'
   */
  passTypeIdentifier: '',

  /**
   * Team ID da conta â€” 10 caracteres, visÃ­vel no topo direito do
   * portal do desenvolvedor, em Membership details.
   * Ex.: 'A1B2C3D4E5'
   */
  teamIdentifier: '',

  /** Nome exibido pelo iOS ao instalar o cartÃ£o. */
  organizationName: site.legalName,
};

/**
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *  TITULAR DO CARTÃƒO
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *
 *  Quem carrega este cartÃ£o na carteira. Para gerar o cartÃ£o de outra
 *  pessoa da equipe (ou de um cliente), troque estes campos e o
 *  `serialNumber` mais abaixo â€” cada pessoa precisa do seu.
 */
export const holder = {
  /** Nome como aparece em destaque no cartÃ£o. Vazio â†’ campo omitido. */
  name: 'Daniel Rangel',

  /**
   * Cargo ou funÃ§Ã£o. Ex.: 'SÃ³cio-fundador', 'Atendimento comercial'.
   * Vazio â†’ a linha some do cartÃ£o. NÃ£o preencha com suposiÃ§Ã£o.
   */
  role: '',

  /**
   * WhatsApp pessoal, SOMENTE DÃGITOS, formato internacional.
   * Vazio â†’ o cartÃ£o cai no WhatsApp da empresa (`site.ts`).
   */
  whatsapp: '5531971186432',

  /** O mesmo nÃºmero, formatado para leitura. Ex.: '(31) 97118-6432' */
  whatsappDisplay: '(31) 97118-6432',
};

/**
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *  O CARTÃƒO
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 */
export const card = {
  /**
   * NÃºmero de sÃ©rie â€” identifica ESTE cartÃ£o dentro do Pass Type ID.
   * Precisa ser Ãºnico por pessoa: dois passes com o mesmo serial se
   * sobrescrevem na carteira de quem instalar os dois.
   */
  serialNumber: 'NW-0001',

  /**
   * Texto lido pelo VoiceOver e exibido pelo iOS antes de instalar.
   * ObrigatÃ³rio pela Apple.
   */
  description: `CartÃ£o digital ${site.name}`,

  /** RÃ³tulo pequeno no topo direito. Vazio â†’ o topo fica sÃ³ com o logo. */
  headerLabel: 'CARTÃƒO',
  headerValue: 'Membro',

  /**
   * Destino do QR Code do cartÃ£o. Ã‰ o que a outra pessoa abre ao
   * escanear â€” a pÃ¡gina de links reÃºne WhatsApp, site e Instagram,
   * entÃ£o ela Ã© o destino certo (melhor que o site institucional).
   */
  qrTarget: `${site.url}/links`,

  /** Texto sob o QR Code, para quem prefere digitar. */
  qrAltText: `${site.url.replace(/^https?:\/\//, '')}/links`,

  /**
   * Cores da marca, no formato aceito pela Apple (`rgb(r, g, b)`).
   * SÃ£o as mesmas de `src/styles/index.css`:
   *   fundo   = --color-void      #05070a
   *   texto   = --color-soft      #f8fafc
   *   rÃ³tulos = --color-electric-300 #7da8ff
   */
  backgroundColor: 'rgb(5, 7, 10)',
  foregroundColor: 'rgb(248, 250, 252)',
  labelColor: 'rgb(125, 168, 255)',
};

/**
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *  CERTIFICADOS â€” caminhos relativos Ã  pasta `wallet/`
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *
 *  NADA DAQUI ENTRA NO GIT: `wallet/certificates/` estÃ¡ no .gitignore.
 *  A chave privada vale tanto quanto a assinatura da empresa; quem a
 *  tiver consegue emitir cartÃµes em nome da NEW WRLD.
 *
 *  HÃ¡ dois caminhos, e o script aceita os dois:
 *
 *  A) Windows (sem Mac, sem OpenSSL) â€” `npm run wallet:csr` gera a
 *     chave privada e o pedido de certificado. A Apple devolve um
 *     `.cer`, e Ã© sÃ³ salvar na pasta. Usa `certificate` + `privateKey`.
 *
 *  B) Mac â€” exporte do Keychain um `.p12` com chave e certificado
 *     juntos. Usa `pkcs12` + a senha na variÃ¡vel de ambiente.
 */
export const certificates = {
  /** Caminho A â€” certificado do Pass Type ID baixado da Apple. */
  certificate: 'certificates/pass.cer',

  /** Caminho A â€” chave privada gerada por `npm run wallet:csr`. */
  privateKey: 'certificates/private-key.pem',

  /** Caminho B â€” alternativa ao par acima. Vazio â†’ usa o caminho A. */
  pkcs12: '',

  /**
   * Senha do `.p12`, lida de variÃ¡vel de ambiente (nunca escrita aqui).
   * Guarde em `.env.local`, que jÃ¡ estÃ¡ fora do Git:
   *     WALLET_CERT_PASSWORD=suasenha
   */
  pkcs12PasswordEnv: 'WALLET_CERT_PASSWORD',

  /**
   * IntermediÃ¡rio da Apple que fecha a cadeia de confianÃ§a.
   * Baixe em https://www.apple.com/certificateauthority/
   * (Worldwide Developer Relations â€” G4) e salve com este nome.
   */
  wwdr: 'certificates/AppleWWDRCAG4.cer',
};

/**
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *  VERSO DO CARTÃƒO â€” derivado dos dados da empresa, nÃ£o editÃ¡vel aqui
 * â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *
 *  Cada item vira uma linha no verso (o lado que abre no â‹¯ do iPhone).
 *  `link` deixa o valor tocÃ¡vel no iOS. Item sem valor Ã© descartado
 *  pelo gerador, entÃ£o nÃ£o Ã© preciso testar campo vazio aqui.
 */
export function backFields() {
  const whatsapp = holder.whatsapp || contact.whatsapp;
  const whatsappDisplay = holder.whatsapp
    ? holder.whatsappDisplay
    : contact.whatsapp;

  return [
    {
      key: 'site',
      label: 'Site',
      value: site.url.replace(/^https?:\/\//, ''),
      link: site.url,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      value: whatsappDisplay,
      link: whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, '')}` : '',
    },
    {
      key: 'email',
      label: 'E-mail',
      value: contact.email,
      link: contact.email ? `mailto:${contact.email}` : '',
    },
    {
      key: 'instagram',
      label: 'Instagram',
      value: social.instagram ? '@newwrld.ofc' : '',
      link: social.instagram,
    },
    {
      key: 'presencial',
      label: 'Atendimento presencial',
      value: contact.locationOnsite,
      link: '',
    },
    {
      key: 'remoto',
      label: 'Atendimento remoto',
      value: contact.locationRemote,
      link: '',
    },
    {
      key: 'horario',
      label: 'HorÃ¡rio',
      /* `contact.hours` comeÃ§a em minÃºscula de propÃ³sito (ver site.ts),
         porque lÃ¡ ele entra no meio de uma frase. Aqui Ã© o valor de um
         campo prÃ³prio, entÃ£o a primeira letra sobe. */
      value: contact.hours
        ? contact.hours.charAt(0).toUpperCase() + contact.hours.slice(1)
        : '',
      link: '',
    },
    {
      key: 'sobre',
      label: site.slogan,
      value: site.shortDescription,
      link: '',
    },
    {
      key: 'como-usar',
      label: 'Como compartilhar',
      value:
        'Mostre o QR Code da frente do cartÃ£o. Quem escanear abre seus ' +
        'canais de contato direto no navegador.',
      link: '',
    },
  ];
}
