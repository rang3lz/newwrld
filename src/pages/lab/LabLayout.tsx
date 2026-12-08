import { Outlet } from 'react-router-dom';
import { ProvedorAviso } from '@/components/lab/Avisos';
import { LabFooter } from '@/components/lab/LabFooter';
import { LabHeader } from '@/components/lab/LabHeader';
import { ProvedorLab } from '@/lib/lab/contexto';

/**
 * ══════════════════════════════════════════════════════════════════
 *  A moldura do NEW WRLD LAB
 * ══════════════════════════════════════════════════════════════════
 *
 *  Cabeçalho, rodapé, acervo e avisos — compartilhados pela
 *  biblioteca e pela página de cada prompt. É aqui que o acervo é
 *  carregado uma vez só: navegar de um prompt para outro não refaz
 *  o pedido ao banco.
 *
 *  O painel administrativo fica FORA desta moldura, de propósito:
 *  é ferramenta de trabalho, não parte da vitrine.
 * ══════════════════════════════════════════════════════════════════
 */
export default function LabLayout() {
  return (
    <ProvedorLab>
      <ProvedorAviso>
        <LabHeader />
        <Outlet />
        <LabFooter />
      </ProvedorAviso>
    </ProvedorLab>
  );
}
