import type { Project } from '@/data/projects';
import symbol from '@/assets/images/simbolo-lampada.webp';

/**
 * Capas dos projetos conceituais.
 *
 * São composições vetoriais montadas aqui no próprio site, em CSS —
 * NÃO são fotografias nem capturas de trabalhos entregues. Essa
 * escolha evita duas armadilhas: usar banco de imagens genérico (que
 * destoa do branding) e dar a entender que existem clientes reais.
 *
 * Ao substituir por projetos reais, troque este componente por um
 * `<img>` com a captura do trabalho.
 */
export function ProjectMockup({ project }: { project: Project }) {
  const accent = `hsl(${project.hue} 83% 58%)`;
  const accentSoft = `hsl(${project.hue} 83% 58% / 0.22)`;

  return (
    <div
      className="relative size-full overflow-hidden bg-[#070B11]"
      style={
        {
          '--accent': accent,
          '--accent-soft': accentSoft,
        } as React.CSSProperties
      }
    >
      {/* Luz de fundo comum a todas as capas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid-texture opacity-40
                   [background-size:34px_34px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `radial-gradient(80% 60% at 50% 110%, ${accentSoft}, transparent 70%)`,
        }}
      />

      <div className="absolute inset-0 grid place-items-center p-7">
        {project.mockup === 'browser' && <BrowserMock />}
        {project.mockup === 'phone' && <PhoneMock />}
        {project.mockup === 'brand' && <BrandMock />}
        {project.mockup === 'card' && <CardMock />}
      </div>

      {/* Véu inferior leve: assenta o mockup na base do card sem
          escurecer o próprio desenho (o texto fica fora da capa). */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-12
                   bg-linear-to-t from-[#070B11]/85 to-transparent"
      />
    </div>
  );
}

/* ── Janela de navegador ────────────────────────────────────────── */
function BrowserMock() {
  return (
    <div
      className="w-full max-w-[21rem] translate-y-2 overflow-hidden rounded-lg
                 border border-white/12 bg-[#0C1219] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.95)]
                 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                 group-hover:-translate-y-0.5 group-hover:scale-[1.02]"
    >
      {/* Barra do navegador */}
      <div className="flex items-center gap-1.5 border-b border-white/8 bg-white/4 px-3 py-2">
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/14" />
        <span className="size-1.5 rounded-full bg-white/10" />
        <span className="ml-2 h-2.5 flex-1 rounded-full bg-white/6" />
      </div>
      {/* Conteúdo em wireframe */}
      <div className="space-y-2.5 p-4">
        <div
          className="h-2 w-16 rounded-full"
          style={{ background: 'var(--accent)' }}
        />
        <div className="h-3.5 w-[82%] rounded bg-white/22" />
        <div className="h-3.5 w-[58%] rounded bg-white/14" />
        <div className="h-1.5 w-[70%] rounded-full bg-white/8" />
        <div className="h-1.5 w-[64%] rounded-full bg-white/8" />
        <div className="flex gap-2 pt-1.5">
          <div
            className="h-5 w-20 rounded-full"
            style={{ background: 'var(--accent)' }}
          />
          <div className="h-5 w-16 rounded-full border border-white/14" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-10 rounded border border-white/8 bg-white/4"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Smartphone ─────────────────────────────────────────────────── */
function PhoneMock() {
  return (
    <div
      className="relative h-[13.5rem] w-[7rem] translate-y-3 rounded-[1.4rem]
                 border border-white/14 bg-[#0C1219] p-1.5
                 shadow-[0_28px_55px_-22px_rgba(0,0,0,0.95)]
                 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                 group-hover:-translate-y-1 group-hover:scale-[1.03]"
    >
      {/* Ilha / entalhe */}
      <span className="absolute left-1/2 top-2.5 h-1 w-8 -translate-x-1/2 rounded-full bg-white/18" />
      <div className="mt-5 h-[calc(100%-1.75rem)] space-y-2 overflow-hidden rounded-[1rem] bg-[#080D13] p-2.5">
        <div
          className="h-1.5 w-10 rounded-full"
          style={{ background: 'var(--accent)' }}
        />
        <div className="h-14 rounded-lg border border-white/8 bg-white/5" />
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-9 rounded border border-white/8 bg-white/4" />
          ))}
        </div>
        <div
          className="mt-1 h-4 rounded-full"
          style={{ background: 'var(--accent)' }}
        />
      </div>
    </div>
  );
}

/* ── Folha de marca ─────────────────────────────────────────────── */
function BrandMock() {
  return (
    <div
      /* 16rem mantém as três linhas dentro do quadro 16:11 do card;
         acima disso a última linha é cortada. */
      className="grid w-full max-w-[16rem] grid-cols-3 gap-2
                 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                 group-hover:scale-[1.03]"
    >
      <div className="col-span-2 row-span-2 grid place-items-center rounded-lg border border-white/10 bg-white/4">
        <img
          src={symbol}
          alt=""
          aria-hidden="true"
          className="h-12 w-auto opacity-90"
        />
      </div>
      <div
        className="aspect-square rounded-lg"
        style={{ background: 'var(--accent)' }}
      />
      <div className="aspect-square rounded-lg border border-white/12 bg-white/8" />
      <div className="col-span-2 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/4 px-3 py-2.5">
        <span className="font-display text-sm font-bold tracking-tight text-white/75">
          Aa
        </span>
        <span className="h-1 flex-1 rounded-full bg-white/12" />
      </div>
      <div className="rounded-lg border border-white/10 bg-[#0C1219]" />
    </div>
  );
}

/* ── Cartão / placa NFC ─────────────────────────────────────────── */
function CardMock() {
  return (
    <div className="relative grid place-items-center">
      {/* Ondas de aproximação */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute rounded-full border opacity-0
                     transition-opacity duration-700 group-hover:opacity-100"
          style={{
            width: `${7 + i * 3.5}rem`,
            height: `${7 + i * 3.5}rem`,
            borderColor: `hsl(${210 + i * 6} 83% 58% / ${0.4 - i * 0.1})`,
          }}
        />
      ))}

      <div
        className="relative h-[8.5rem] w-[13.5rem] rotate-[-7deg] overflow-hidden
                   rounded-xl border border-white/14
                   bg-[linear-gradient(145deg,#141C26,#080D13)] p-4
                   shadow-[0_26px_50px_-18px_rgba(0,0,0,0.95)]
                   transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                   group-hover:rotate-[-3deg] group-hover:scale-[1.04]"
      >
        {/* Reflexo metálico diagonal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rotate-12
                     bg-[linear-gradient(100deg,transparent_42%,rgba(255,255,255,0.09)_50%,transparent_58%)]"
        />
        <img src={symbol} alt="" aria-hidden="true" className="h-8 w-auto" />
        <div className="absolute bottom-4 left-4 space-y-1.5">
          <div className="h-1.5 w-20 rounded-full bg-white/22" />
          <div className="h-1.5 w-14 rounded-full bg-white/10" />
        </div>
        {/* Antena NFC estilizada */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="absolute right-4 bottom-4 size-6"
          style={{ color: 'var(--accent)' }}
        >
          <path
            d="M5 8a9 9 0 0 1 0 8M9 6.5a13 13 0 0 1 0 11M13 5a17 17 0 0 1 0 14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
