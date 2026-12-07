import type { SVGProps } from 'react';
import type { LinkKind } from '@/config/links';

/**
 * Ícones dos botões da página de links.
 *
 * WhatsApp e Instagram são MARCAS: o desenho é o glifo oficial, em
 * `currentColor`, para herdar o azul da NEW WRLD em vez de trazer o
 * verde e o degradê rosa das outras empresas para dentro da paleta.
 *
 * O glifo do WhatsApp repete o que existe no botão flutuante do site
 * (`layout/WhatsAppFab.tsx`) de propósito: a página de links precisa
 * ser independente dos componentes do site institucional, para que
 * uma mudança lá nunca a altere sem aviso.
 */

function WhatsAppGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35Z" />
      <path
        fillRule="evenodd"
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.84c2.16 0 4.19.84 5.72 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.08-8.09 8.08a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.02 8.02 0 0 1-1.23-4.28c0-4.45 3.63-8.07 8.09-8.07Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function GlobeGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.75 12h18.5" />
      <path d="M12 2.75c2.35 2.55 3.68 5.83 3.68 9.25S14.35 18.7 12 21.25C9.65 18.7 8.32 15.42 8.32 12S9.65 5.3 12 2.75Z" />
      <path d="M4.6 6.4c2.2 1.3 4.75 2 7.4 2s5.2-.7 7.4-2" />
      <path d="M4.6 17.6c2.2-1.3 4.75-2 7.4-2s5.2.7 7.4 2" />
    </svg>
  );
}

function InstagramGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

const GLYPHS = {
  whatsapp: WhatsAppGlyph,
  website: GlobeGlyph,
  instagram: InstagramGlyph,
} as const;

/** Resolve o ícone a partir do tipo do botão. */
export function LinkGlyph({
  kind,
  className,
}: {
  kind: LinkKind;
  className?: string;
}) {
  const Glyph = GLYPHS[kind];
  return <Glyph className={className} />;
}
