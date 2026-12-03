import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Section } from '@/components/ui/Section';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { pillars } from '@/data/content';
import { site } from '@/config/site';
import flameImage from '@/assets/images/lampada-chama-vertical.webp';
import flameVideo from '@/assets/video/sobre-lampada-chama.mp4';

/*
 * A CHAMA É UM VÍDEO EM LOOP — e tem de continuar sendo.
 *
 * Já se tentou animá-la com filtro SVG: `feTurbulence` +
 * `feDisplacementMap` sobre uma cópia da imagem fazia os pixels
 * ondularem de verdade, e travava a página — 326 ms de tarefas longas
 * a cada 4 s, contra 62 ms sem o filtro, mesmo já restrito a desktop,
 * à seção visível e a 58% da área. O navegador refaz o campo de ruído
 * a cada quadro, na CPU. O vídeo roda no decodificador, fora da
 * thread principal, e sai de graça em comparação.
 *
 * O ARQUIVO PESA 2,1 MB (720×1280, 7,9 s) — de longe o maior do site,
 * contra ~106 kB do pacote de scripts. Ele só é baixado por quem rola
 * até aqui, porque navegador nenhum inicia um vídeo em autoplay fora
 * da tela, e `preload="metadata"` segura o resto. Ainda assim: se um
 * dia houver ffmpeg por perto, vale reencodar para WebM/AV1 e cortar
 * isso para algo perto de 400 kB.
 *
 * `flameImage` NÃO é sobra: é o que aparece para quem pediu menos
 * movimento. Não troque por um `poster` do vídeo sem manter esse
 * caminho — autoplay desligado deixaria a moldura preta.
 */
export function About() {
  const reduced = useReducedMotion();
  const figureRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <Section id="sobre" ariaLabel="Sobre a NEW WRLD" divider={false} surface="light">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* ─── Texto ──────────────────────────────────────────── */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="01">Sobre nós</Eyebrow>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-h1 font-bold">
                <span className="text-soft">Não apenas acompanhamos o futuro.</span>
                <br />
                <span className="text-gradient">Nós o construímos.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-7 max-w-xl space-y-5 text-lead text-slate-400">
                <p>
                  A {site.name} nasceu para transformar a maneira como empresas se
                  conectam ao mundo digital. Unimos estratégia, criatividade e
                  tecnologia para desenvolver soluções que fazem sentido para o seu
                  negócio.
                </p>
                <p className="text-slate-300">
                  Mais do que oferecer serviços, queremos construir possibilidades.
                </p>
              </div>
            </Reveal>

            {/* ─── Quatro pilares ─────────────────────────────── */}
            <ul
              className="mt-12 grid gap-px overflow-hidden rounded-card
                           border border-white/8 bg-white/6 sm:grid-cols-2"
            >
              {pillars.map((pillar, i) => (
                <Reveal
                  as="li"
                  key={pillar.title}
                  delay={0.1 + i * 0.07}
                  className="group relative bg-void/92 p-6
                             transition-colors duration-500 hover:bg-surface-2/80"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0
                               transition-opacity duration-500 group-hover:opacity-100
                               bg-[radial-gradient(120%_90%_at_0%_0%,rgba(37,99,235,0.16),transparent_62%)]"
                  />
                  <div className="relative">
                    <pillar.icon
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className="size-6 text-electric-400 transition-[filter,color] duration-500
                                 group-hover:text-electric-200
                                 group-hover:[filter:drop-shadow(0_0_10px_rgba(79,133,245,0.75))]"
                    />
                    <h3 className="mt-5 font-display text-base font-semibold text-soft">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* ─── Peça visual ────────────────────────────────────── */}
          <div
            ref={figureRef}
            className="relative lg:col-span-5 lg:sticky lg:top-28"
          >
            <Reveal from="right" distance={34} delay={0.1}>
              {/* A moldura segue ESCURA mesmo com a seção clara: a
                  chama é feita de luz e só existe contra o escuro.
                  `data-surface="dark"` devolve o tema escuro a ela e
                  a tudo que está dentro, inclusive a legenda. */}
              <figure
                data-surface="dark"
                className="relative overflow-hidden rounded-[1.75rem]
                           border border-white/8 bg-void"
              >
                {/* Brilho de fundo que transborda a moldura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10
                             bg-[radial-gradient(60%_45%_at_50%_42%,rgba(37,99,235,0.3),transparent_70%)]
                             mix-blend-screen"
                />
                {reduced ? (
                  <img
                    src={flameImage}
                    alt="Lâmpada incandescente envolvida por uma chama de luz azul, símbolo visual da NEW WRLD."
                    width={374}
                    height={941}
                    loading="lazy"
                    decoding="async"
                    /* A arte parada é um recorte muito alto (1:2,5).
                       Ancorar em 78% da altura mantém a lâmpada no
                       quadro com a chama subindo — recortar pelo centro
                       deixaria só a fumaça, sem o símbolo. */
                    className="aspect-[3/4.1] w-full scale-[1.02] object-cover
                               object-[center_78%]"
                  />
                ) : (
                  <motion.video
                    src={flameVideo}
                    /* Vídeo decorativo em loop, sem faixa de áudio e sem
                       controles: para o leitor de tela ele é uma imagem,
                       com a mesma descrição que a arte parada tinha.
                       Anunciá-lo como mídia reproduzível ofereceria um
                       play que não existe. */
                    role="img"
                    aria-label="Lâmpada incandescente envolvida por uma chama de luz azul, símbolo visual da NEW WRLD."
                    width={720}
                    height={1280}
                    autoPlay
                    loop
                    muted
                    playsInline
                    /* `metadata`, não `auto`: o navegador busca só o
                       cabeçalho até decidir tocar, e só decide quando a
                       seção entra na tela. Quem nunca rola até aqui não
                       paga os 2,1 MB. */
                    preload="metadata"
                    style={{ y }}
                    /* O vídeo é 9:16, mais estreito que a moldura, então
                       `object-cover` corta altura. Ancorar em 62% sacrifica
                       a ponta da fumaça para manter a lâmpada inteira e o
                       brilho da base, que são o símbolo da marca. */
                    className="aspect-[3/4.1] w-full scale-[1.02] object-cover
                               object-[center_62%]"
                  />
                )}

                {/* Marca de canto */}
                <figcaption
                  className="absolute inset-x-4 bottom-4 z-20 flex items-center
                             justify-between gap-4 rounded-2xl border border-white/10
                             bg-void/70 px-5 py-4 backdrop-blur-xl"
                >
                  <span className="text-eyebrow font-medium uppercase text-slate-400">
                    {site.tagline}
                  </span>
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-electric-300
                               shadow-[0_0_12px_rgba(125,168,255,0.95)]"
                  />
                </figcaption>
              </figure>
            </Reveal>

            {/* Linha luminosa que atravessa a coluna */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 top-10 hidden h-40 w-px
                         bg-linear-to-b from-transparent via-electric/50 to-transparent
                         lg:block"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
