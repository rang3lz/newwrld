import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  Area,
  Campo,
  CampoImagem,
  CampoImagens,
  Seletor,
} from '@/components/lab/admin/Campos';
import { rascunhoVazio } from '@/lib/lab/tipos';
import type { PromptLab, RascunhoPrompt } from '@/lib/lab/tipos';

type Props = {
  /** `null` cria; um prompt edita o que já existe. */
  prompt: PromptLab | null;
  /** Rótulos já cadastrados, para sugerir no campo de categoria. */
  categorias: string[];
  onSalvar: (rascunho: RascunhoPrompt) => Promise<void>;
  onCancelar: () => void;
};

/**
 * ══════════════════════════════════════════════════════════════════
 *  O formulário de um prompt
 * ══════════════════════════════════════════════════════════════════
 *
 *  Dois campos são obrigatórios — o título e o comando —, porque sem
 *  eles não há o que publicar. Todo o resto é opcional, e campo
 *  vazio simplesmente não aparece na biblioteca: é assim que se
 *  evita cadastrar texto de enfeite só para "completar" a ficha.
 *
 *  O CÓDIGO NÃO SE DIGITA. Ele é atribuído pelo banco na criação e
 *  acompanha o conteúdo para sempre, inclusive quando o prompt é
 *  despublicado e republicado — é o que a legenda do carrossel
 *  promete, e mudar isso quebraria posts já no ar.
 * ══════════════════════════════════════════════════════════════════
 */
export function EditorPrompt({ prompt, categorias, onSalvar, onCancelar }: Props) {
  const [form, setForm] = useState<RascunhoPrompt>(() =>
    prompt
      ? {
          titulo: prompt.titulo,
          descricao: prompt.descricao,
          categoria: prompt.categoria,
          ferramenta: prompt.ferramenta,
          capa: prompt.capa,
          imagens: [...prompt.imagens],
          texto: prompt.texto,
          resultado: prompt.resultado,
          instrucoes: prompt.instrucoes,
          instagram: prompt.instagram,
          status: prompt.status,
        }
      : { ...rascunhoVazio, imagens: [] },
  );
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  const campo = <C extends keyof RascunhoPrompt>(
    chave: C,
    valor: RascunhoPrompt[C],
  ) => setForm((atual) => ({ ...atual, [chave]: valor }));

  async function enviar(evento: React.FormEvent) {
    evento.preventDefault();
    setErro('');

    if (!form.titulo.trim()) return setErro('O título é obrigatório.');
    if (!form.texto.trim()) return setErro('O prompt não pode ficar vazio.');

    setSalvando(true);
    try {
      await onSalvar(form);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível salvar.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="space-y-6">
      {/* ── Identificação ──────────────────────────────────────── */}
      <div className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3">
        <p className="text-[0.75rem] text-slate-500">Código</p>
        <p className="mt-0.5 font-mono text-[0.9375rem] font-semibold text-electric-300">
          {prompt?.codigo ?? 'gerado ao salvar'}
        </p>
      </div>

      <Campo
        rotulo="Título"
        obrigatorio
        valor={form.titulo}
        onChange={(v) => campo('titulo', v)}
        placeholder="Carrossel infinito para Instagram"
      />

      <Area
        rotulo="Descrição"
        linhas={2}
        valor={form.descricao}
        onChange={(v) => campo('descricao', v)}
        dica="Uma linha. É o que aparece no card da biblioteca."
        placeholder="Crie um carrossel contínuo, profissional e de alto impacto."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo
          rotulo="Categoria"
          valor={form.categoria}
          onChange={(v) => campo('categoria', v)}
          lista={categorias}
          dica="Escolha uma existente ou escreva uma nova — a aba é criada sozinha."
          placeholder="Redes sociais"
        />

        <Campo
          rotulo="Ferramenta de IA"
          valor={form.ferramenta}
          onChange={(v) => campo('ferramenta', v)}
          dica="Opcional. Aparece como etiqueta no card."
          placeholder="ChatGPT"
        />
      </div>

      <CampoImagem
        rotulo="Imagem de capa"
        valor={form.capa}
        onChange={(v) => campo('capa', v)}
        dica="Proporção 16:10. Sem capa, o card desenha uma placa com o código."
      />

      <Area
        rotulo="Prompt completo"
        obrigatorio
        mono
        linhas={10}
        valor={form.texto}
        onChange={(v) => campo('texto', v)}
        dica="Copiado exatamente como está aqui, com as quebras de linha."
      />

      <Area
        rotulo="Resultado esperado"
        linhas={3}
        valor={form.resultado}
        onChange={(v) => campo('resultado', v)}
        dica="Opcional. O que a pessoa deve receber de volta."
      />

      <Area
        rotulo="Instruções de utilização"
        linhas={4}
        valor={form.instrucoes}
        onChange={(v) => campo('instrucoes', v)}
        dica="Opcional. O que trocar, o que ajustar, o que não mexer."
      />

      <div>
        <p className="mb-2 text-[0.8125rem] font-medium text-slate-200">
          Imagens do resultado
        </p>
        <CampoImagens
          valores={form.imagens}
          onChange={(v) => campo('imagens', v)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Campo
          rotulo="Link da publicação no Instagram"
          type="url"
          valor={form.instagram}
          onChange={(v) => campo('instagram', v)}
          dica="Opcional. Vira o botão “Ver a publicação”."
          placeholder="https://www.instagram.com/p/…"
        />

        <Seletor
          rotulo="Status"
          valor={form.status}
          onChange={(v) =>
            campo('status', v === 'publicado' ? 'publicado' : 'rascunho')
          }
          dica="Publicado entra na biblioteca na hora."
          opcoes={[
            { valor: 'rascunho', rotulo: 'Rascunho' },
            { valor: 'publicado', rotulo: 'Publicado' },
          ]}
        />
      </div>

      {erro && (
        <p
          role="alert"
          className="rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-3
                     text-[0.8125rem] text-rose-300"
        >
          {erro}
        </p>
      )}

      <div className="flex flex-wrap gap-3 border-t border-white/8 pt-5">
        <button
          type="submit"
          disabled={salvando}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-electric
                     px-5 text-[0.875rem] font-medium text-white transition-colors
                     hover:bg-electric-600 disabled:opacity-50"
        >
          {salvando && (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          )}
          {prompt ? 'Salvar alterações' : 'Criar prompt'}
        </button>

        <button
          type="button"
          onClick={onCancelar}
          className="inline-flex h-11 items-center rounded-full border border-white/12
                     px-5 text-[0.875rem] text-slate-300 transition-colors
                     hover:border-white/25 hover:text-soft"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
