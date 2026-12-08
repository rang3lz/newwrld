/**
 * Quanto se espera pela API do navegador antes de usar a reserva.
 *
 * `navigator.clipboard.writeText` pode nunca se resolver: quando o
 * documento está sem foco, ou quando há um pedido de permissão de
 * área de transferência pendente, a promessa fica em aberto — não
 * rejeita, só não termina. Sem este corte, o botão de copiar ficaria
 * mudo para sempre, sem confirmar e sem avisar do erro.
 */
const LIMITE_MS = 1200;

/**
 * Copia um texto para a área de transferência.
 *
 * Dois caminhos, nesta ordem:
 *
 *   1. `navigator.clipboard`, que é o jeito certo — mas só existe em
 *      contexto seguro (https ou localhost) e pode travar, ver acima;
 *   2. um campo oculto com `execCommand`, obsoleto mas síncrono, que
 *      funciona em http e em navegador antigo.
 *
 * Devolve `true` quando conseguiu, para quem chamou decidir que
 * confirmação mostrar.
 */
export async function copiarTexto(valor: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      const escreveu = await Promise.race([
        navigator.clipboard.writeText(valor).then(() => true),
        atrasar(LIMITE_MS).then(() => false),
      ]);
      if (escreveu) return true;
    }
  } catch {
    /* Permissão negada ou documento sem foco: tenta a reserva. */
  }
  return porCampoOculto(valor);
}

function atrasar(ms: number): Promise<void> {
  return new Promise((resolver) => window.setTimeout(resolver, ms));
}

function porCampoOculto(valor: string): boolean {
  try {
    const campo = document.createElement('textarea');
    campo.value = valor;
    campo.setAttribute('readonly', '');
    campo.style.position = 'fixed';
    campo.style.top = '-1000px';
    campo.style.opacity = '0';
    document.body.appendChild(campo);
    campo.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(campo);
    return ok;
  } catch {
    return false;
  }
}
