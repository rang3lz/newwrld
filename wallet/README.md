# Cartão NEW WRLD para a Apple Wallet

Cartão digital no formato **storeCard** — o mesmo tipo dos cartões de
fidelidade. Fica na carteira do iPhone, abre em tela cheia com o QR
Code no rodapé e não expira nem é arquivado pelo iOS.

O QR leva para a página `/links`, onde quem escaneia encontra WhatsApp,
site e Instagram. É o cartão de visita da empresa dentro do celular.

```
wallet/
├── pass.config.mjs        ← o que aparece no cartão (único arquivo a editar)
├── certificates/          ← chave e certificados. Fora do Git.
└── build/                 ← gerado por `npm run wallet`. Fora do Git.
    ├── new-wrld.pkpass    ← o cartão, pronto para instalar
    ├── new-wrld.pass/     ← o conteúdo bruto, para inspeção
    └── preview-cartao.png ← prévia do visual
```

## Comandos

```bash
npm run wallet:preview   # só a prévia em PNG — não precisa de certificado
npm run wallet:csr       # gera a chave e o pedido de certificado da Apple
npm run wallet           # gera, assina e empacota o .pkpass
```

`npm run wallet` **não falha** quando ainda não há certificado: monta o
cartão, grava a prévia e lista o que está faltando.

---

## Por que precisa da Apple

Um `.pkpass` só instala se estiver assinado por um certificado emitido
pela Apple para um **Pass Type ID**. Não é uma formalidade: o iPhone
confere a assinatura e recusa, sem explicação, qualquer arquivo que não
feche a cadeia — por isso não existe caminho gratuito para um cartão
próprio na Wallet.

Custo: **Apple Developer Program, US$ 99/ano**. O mesmo certificado
emite cartões ilimitados — para a equipe inteira e para clientes.

Duas coisas que a Wallet **não** entrega:

- **NFC por aproximação.** Exige uma permissão especial da Apple,
  reservada a fidelidade, transporte e pagamento com acordo comercial.
  O cartão da carteira se compartilha por QR Code ou link; o NFC
  continua sendo o cartão físico.
- **Edição pelo iPhone.** O conteúdo é definido aqui, na geração.
  Mudou o telefone? Gere de novo e reinstale.

---

## Passo a passo

### 1. Preencha o cartão

Em [`pass.config.mjs`](pass.config.mjs): titular, função, serial. Os
dados da empresa (e-mail, WhatsApp, Instagram, horário, praça) vêm de
`src/config/site.ts` e não se repetem aqui.

```bash
npm run wallet:preview
```

Abra `build/preview-cartao.png` e confira o texto antes de gastar com a
Apple. O cartão é estreito: nome com mais de ~22 caracteres é cortado.

### 2. Gere o pedido de certificado

```bash
npm run wallet:csr
```

Cria a chave privada e o arquivo `.certSigningRequest`. **Não precisa
de Mac nem de OpenSSL** — a parte que normalmente se faz no Keychain
Access acontece no script.

### 3. Na Apple (developer.apple.com)

1. Assine o Apple Developer Program, se ainda não tiver.
2. **Identifiers → + → Pass Type IDs.** Crie um ID no formato
   `pass.app.vercel.new-wrld.cartao`. Copie-o para
   `apple.passTypeIdentifier` em `pass.config.mjs`.
3. **Membership details.** Copie o Team ID (10 caracteres) para
   `apple.teamIdentifier`.
4. **Certificates → + → Pass Type ID Certificate.** Escolha o ID criado
   e envie o `.certSigningRequest` do passo 2.
5. Baixe o `.cer` e salve como `certificates/pass.cer`.
6. Baixe o intermediário **Worldwide Developer Relations — G4** em
   <https://www.apple.com/certificateauthority/> e salve como
   `certificates/AppleWWDRCAG4.cer`.

### 4. Gere o cartão

```bash
npm run wallet
```

Sai em `build/new-wrld.pkpass`.

### 5. Instale no iPhone

Mande o arquivo por **AirDrop, e-mail ou WhatsApp** e toque nele: o iOS
abre a tela *Adicionar à Carteira*.

---

## Distribuir pelo site

Para que qualquer pessoa adicione o cartão a partir do navegador:

```bash
cp wallet/build/new-wrld.pkpass public/cartao.pkpass
```

Publique. O `vercel.json` já envia `.pkpass` com o cabeçalho
`application/vnd.apple.pkpass`, que é o que faz o Safari abrir a tela da
Carteira em vez de baixar um arquivo solto. O endereço fica
`new-wrld.vercel.app/cartao.pkpass`.

> No Android o arquivo não abre: a Carteira do Google usa outro formato.
> Se o cartão for virar produto, vale deixar o botão do site checando o
> sistema e oferecendo `/links` como alternativa.

## Um cartão por pessoa

Cada titular precisa do seu `serialNumber` — dois cartões com o mesmo
serial se sobrescrevem na carteira de quem instalar os dois. Troque
`holder` e `serialNumber` em `pass.config.mjs` e rode de novo.

## Como o gerador funciona

`scripts/build-wallet-pass.mjs`, em seis passos: redimensiona as
imagens da marca (`src/assets/images`), escreve o `pass.json`, calcula o
SHA-1 de cada arquivo no `manifest.json`, assina esse manifesto com
PKCS#7 destacado, compacta tudo num ZIP com os arquivos na raiz e
renderiza a prévia.

Assinatura e ZIP são feitos em JavaScript (`node-forge` + `zlib`), sem
depender de OpenSSL nem de ferramentas da Apple — por isso roda no
Windows e em qualquer CI.
