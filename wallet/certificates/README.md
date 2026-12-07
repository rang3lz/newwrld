# Certificados do cartão da Apple Wallet

**Nada desta pasta entra no Git.** O `.gitignore` da raiz ignora tudo
aqui, menos este arquivo.

A chave privada vale como a assinatura da empresa: quem a tiver emite
cartões em nome da NEW WRLD. Ela não se recupera — se perder, é preciso
gerar outra e emitir um certificado novo na Apple.

## O que fica aqui

| Arquivo | De onde vem | Pode perder? |
| --- | --- | --- |
| `private-key.pem` | `npm run wallet:csr` | **Não.** Guarde uma cópia no gerenciador de senhas da empresa. |
| `CertificateSigningRequest.certSigningRequest` | `npm run wallet:csr` | Sim — é só o pedido; some depois que a Apple emite o certificado. |
| `pass.cer` | Portal da Apple, depois de enviar o CSR | Sim — dá para baixar de novo no portal. |
| `AppleWWDRCAG4.cer` | <https://www.apple.com/certificateauthority/> | Sim — é público. |

Alternativa (Mac): um único `certificado.p12` exportado do Keychain,
apontado em `certificates.pkcs12` no `wallet/pass.config.mjs`, com a
senha em `.env.local` na variável `WALLET_CERT_PASSWORD`.

## Validade

O certificado do Pass Type ID dura **1 ano**. Quando vencer, o gerador
avisa e para. Para renovar, gere um pedido novo com a **mesma chave**:

```bash
npm run wallet:csr -- --reuse-key
```

e envie-o no portal da Apple, como na primeira vez. Cartões já
instalados nos iPhones continuam funcionando; só a geração de novos
para enquanto o certificado estiver vencido.

Passo a passo completo: `wallet/README.md`.
