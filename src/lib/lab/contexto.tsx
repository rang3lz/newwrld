import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { derivarCategorias } from '@/lib/lab/categorias';
import { listarPublicados } from '@/lib/lab/leitura';
import type { Categoria, PromptLab } from '@/lib/lab/tipos';

/**
 * ══════════════════════════════════════════════════════════════════
 *  NEW WRLD LAB — O ACERVO, CARREGADO UMA VEZ SÓ
 * ══════════════════════════════════════════════════════════════════
 *
 *  O cabeçalho precisa das categorias para montar o menu; a
 *  biblioteca precisa dos prompts para montar a grade; a página de
 *  um prompt precisa da lista para sugerir o resto. Sem um ponto
 *  comum, seriam três chamadas ao banco na mesma tela.
 *
 *  Então o acervo é buscado no topo da área e distribuído daqui. A
 *  navegação entre a biblioteca e a página de um prompt não refaz o
 *  pedido: é troca de rota dentro da mesma SPA.
 * ══════════════════════════════════════════════════════════════════
 */

type Acervo = {
  prompts: PromptLab[];
  categorias: Categoria[];
  carregando: boolean;
  /** Recarrega do banco — usado depois de publicar pelo painel. */
  recarregar: () => void;
};

const ContextoLab = createContext<Acervo | null>(null);

export function ProvedorLab({ children }: { children: React.ReactNode }) {
  const [prompts, setPrompts] = useState<PromptLab[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    let vivo = true;
    setCarregando(true);

    listarPublicados()
      .then((lista) => {
        /* O componente pode ter saído da tela enquanto o banco
           respondia; gravar aqui avisaria de atualização em
           componente desmontado. */
        if (vivo) setPrompts(lista);
      })
      .finally(() => {
        if (vivo) setCarregando(false);
      });

    return () => {
      vivo = false;
    };
  }, [versao]);

  const recarregar = useCallback(() => setVersao((v) => v + 1), []);

  const valor = useMemo<Acervo>(
    () => ({
      prompts,
      categorias: derivarCategorias(prompts),
      carregando,
      recarregar,
    }),
    [prompts, carregando, recarregar],
  );

  return <ContextoLab.Provider value={valor}>{children}</ContextoLab.Provider>;
}

/** O acervo publicado. Só funciona dentro do `ProvedorLab`. */
export function useAcervo(): Acervo {
  const valor = useContext(ContextoLab);
  if (!valor) {
    throw new Error('useAcervo precisa estar dentro de <ProvedorLab>.');
  }
  return valor;
}
