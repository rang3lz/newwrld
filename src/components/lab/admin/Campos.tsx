import { useId, useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { ErroLab, enviarImagem } from '@/lib/lab/repositorio';
import { cn } from '@/lib/utils';

/**
 * ══════════════════════════════════════════════════════════════════
 *  Campos do painel administrativo
 * ══════════════════════════════════════════════════════════════════
 *
 *  Aparência sóbria e uniforme: o painel é ferramenta de trabalho,
 *  e o que importa nele é ler o próprio conteúdo sem esforço.
 *
 *  Todo rótulo é um <label> ligado ao campo por id — clicar no
 *  rótulo põe o foco no campo, e o leitor de tela anuncia os dois
 *  juntos.
 * ══════════════════════════════════════════════════════════════════
 */

const caixa =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 ' +
  'text-[0.875rem] text-soft placeholder:text-slate-600 transition-colors ' +
  'focus:border-electric/60 focus:outline-none';

function Rotulo({
  htmlFor,
  children,
  dica,
  obrigatorio,
}: {
  htmlFor: string;
  children: React.ReactNode;
  dica?: string;
  obrigatorio?: boolean;
}) {
  return (
    <div className="mb-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[0.8125rem] font-medium text-slate-200"
      >
        {children}
        {obrigatorio && (
          <span aria-hidden="true" className="ml-1 text-electric-300">
            *
          </span>
        )}
      </label>
      {dica && <p className="mt-0.5 text-[0.75rem] text-slate-500">{dica}</p>}
    </div>
  );
}

export function Campo({
  rotulo,
  valor,
  onChange,
  dica,
  placeholder,
  obrigatorio,
  type = 'text',
  lista,
}: {
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  dica?: string;
  placeholder?: string;
  obrigatorio?: boolean;
  type?: string;
  /** Sugestões de preenchimento (usado pela categoria). */
  lista?: string[];
}) {
  const id = useId();
  const idLista = `${id}-lista`;

  return (
    <div>
      <Rotulo htmlFor={id} dica={dica} obrigatorio={obrigatorio}>
        {rotulo}
      </Rotulo>
      <input
        id={id}
        type={type}
        value={valor}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        list={lista?.length ? idLista : undefined}
        autoComplete="off"
        className={caixa}
      />
      {/* `datalist` sugere o que já existe sem impedir o que é novo:
          é exatamente o comportamento pedido para a categoria. */}
      {lista && lista.length > 0 && (
        <datalist id={idLista}>
          {lista.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      )}
    </div>
  );
}

export function Area({
  rotulo,
  valor,
  onChange,
  dica,
  placeholder,
  linhas = 4,
  obrigatorio,
  mono = false,
}: {
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  dica?: string;
  placeholder?: string;
  linhas?: number;
  obrigatorio?: boolean;
  /** `true` no texto do comando: alinhamento importa ali. */
  mono?: boolean;
}) {
  const id = useId();

  return (
    <div>
      <Rotulo htmlFor={id} dica={dica} obrigatorio={obrigatorio}>
        {rotulo}
      </Rotulo>
      <textarea
        id={id}
        value={valor}
        rows={linhas}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        /* `spellCheck` desligado no comando: prompt tem colchete,
           marcador e termo técnico, e o sublinhado vermelho em cada
           um deles só atrapalha a revisão. */
        spellCheck={!mono}
        className={cn(
          caixa,
          'resize-y leading-relaxed',
          mono && 'font-mono text-[0.8125rem]',
        )}
      />
    </div>
  );
}

export function Seletor({
  rotulo,
  valor,
  onChange,
  opcoes,
  dica,
}: {
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  opcoes: { valor: string; rotulo: string }[];
  dica?: string;
}) {
  const id = useId();

  return (
    <div>
      <Rotulo htmlFor={id} dica={dica}>
        {rotulo}
      </Rotulo>
      <select
        id={id}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        className={caixa}
      >
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   IMAGENS
   ═══════════════════════════════════════════════════════════════════ */

/**
 * Envia um arquivo e devolve a URL, ou aceita uma URL colada.
 *
 * As duas entradas existem porque nem toda imagem precisa morar no
 * Storage: uma arte já publicada em outro lugar pode ser apontada
 * direto, sem segunda cópia.
 */
export function CampoImagem({
  rotulo,
  valor,
  onChange,
  dica,
}: {
  rotulo: string;
  valor: string;
  onChange: (url: string) => void;
  dica?: string;
}) {
  const id = useId();
  const entrada = useRef<HTMLInputElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  async function aoEscolher(arquivo: File | undefined) {
    if (!arquivo) return;
    setErro('');
    setEnviando(true);
    try {
      onChange(await enviarImagem(arquivo));
    } catch (e) {
      setErro(e instanceof ErroLab ? e.message : 'Falha ao enviar a imagem.');
    } finally {
      setEnviando(false);
      /* Limpa a entrada para que escolher o MESMO arquivo de novo
         dispare o evento outra vez. */
      if (entrada.current) entrada.current.value = '';
    }
  }

  return (
    <div>
      <Rotulo htmlFor={id} dica={dica}>
        {rotulo}
      </Rotulo>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {valor ? (
          <img
            src={valor}
            alt="Prévia da imagem escolhida"
            className="h-24 w-40 shrink-0 rounded-xl border border-white/10 object-cover"
          />
        ) : (
          <div className="grid h-24 w-40 shrink-0 place-items-center rounded-xl border border-dashed border-white/12 text-slate-600">
            <ImagePlus aria-hidden="true" className="size-5" />
          </div>
        )}

        <div className="flex-1 space-y-2">
          <input
            id={id}
            value={valor}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Cole uma URL ou envie um arquivo"
            className={caixa}
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => entrada.current?.click()}
              disabled={enviando}
              className="inline-flex h-9 items-center gap-2 rounded-full border
                         border-white/12 px-3.5 text-[0.8125rem] text-slate-300
                         transition-colors hover:border-electric/50 hover:text-soft
                         disabled:opacity-50"
            >
              {enviando ? (
                <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
              ) : (
                <ImagePlus aria-hidden="true" className="size-3.5" />
              )}
              {enviando ? 'Enviando…' : 'Enviar arquivo'}
            </button>

            {valor && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex h-9 items-center gap-2 rounded-full border
                           border-white/12 px-3.5 text-[0.8125rem] text-slate-400
                           transition-colors hover:border-rose-400/50 hover:text-rose-300"
              >
                <Trash2 aria-hidden="true" className="size-3.5" />
                Remover
              </button>
            )}
          </div>

          <input
            ref={entrada}
            type="file"
            accept="image/webp,image/jpeg,image/png,image/avif"
            onChange={(e) => aoEscolher(e.target.files?.[0])}
            className="sr-only"
          />

          {erro && <p className="text-[0.75rem] text-rose-300">{erro}</p>}
        </div>
      </div>
    </div>
  );
}

/** Lista de imagens de resultado: acrescenta e remove uma a uma. */
export function CampoImagens({
  valores,
  onChange,
}: {
  valores: string[];
  onChange: (urls: string[]) => void;
}) {
  return (
    <div className="space-y-3">
      {valores.map((url, indice) => (
        <CampoImagem
          key={`${url}-${indice}`}
          rotulo={`Imagem de resultado ${indice + 1}`}
          valor={url}
          onChange={(nova) => {
            const copia = [...valores];
            /* Esvaziar o campo REMOVE o item: é o que a pessoa
               espera ao apagar a imagem de uma lista. */
            if (nova) copia[indice] = nova;
            else copia.splice(indice, 1);
            onChange(copia);
          }}
        />
      ))}

      <button
        type="button"
        onClick={() => onChange([...valores, ''])}
        className="inline-flex h-9 items-center gap-2 rounded-full border
                   border-white/12 px-3.5 text-[0.8125rem] text-slate-300
                   transition-colors hover:border-electric/50 hover:text-soft"
      >
        <ImagePlus aria-hidden="true" className="size-3.5" />
        Acrescentar imagem de resultado
      </button>
    </div>
  );
}
