import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/layout/Preloader';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { Embers } from '@/components/layout/Embers';
import { WhatsAppFab } from '@/components/layout/WhatsAppFab';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { features } from '@/config/site';
import { scrollToId } from '@/lib/utils';
import Home from '@/pages/Home';

// As páginas secundárias saem do pacote inicial: quem chega pela
// home não baixa o texto jurídico nem a página de erro.
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Links = lazy(() => import('@/pages/Links'));
const Prompts = lazy(() => import('@/pages/Prompts'));

/**
 * Restaura a posição de rolagem entre rotas e resolve âncoras
 * vindas de outra página (ex.: /#contato a partir do rodapé legal).
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (hash) {
      // Espera a nova rota pintar antes de procurar o destino.
      const timer = window.setTimeout(
        () => scrollToId(hash.replace('#', ''), reduced),
        120,
      );
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, reduced]);

  return null;
}

/** Tela de espera das rotas carregadas sob demanda. */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Carregando"
      className="grid min-h-dvh place-items-center"
    >
      <span className="size-6 animate-spin rounded-full border-2 border-white/10 border-t-electric-300" />
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  /**
   * Duas rotas vivem FORA da moldura institucional — cabeçalho,
   * rodapé, preloader, barra de progresso e botão flutuante. Só as
   * brasas do fundo continuam, porque são as "partículas luminosas"
   * do cenário delas.
   *
   *   `/links`    porta de entrada do Instagram, não página do site;
   *   `/prompts`  bancada de trabalho interna das artes do Instagram.
   *
   * Nada do site muda por causa disto: a bandeira apenas OMITE
   * componentes em rotas que não são do site.
   */
  const semChrome = ['/links', '/prompts'];
  const chrome = !semChrome.includes(pathname);

  return (
    <>
      {chrome && features.preloader && <Preloader />}
      {chrome && <ScrollProgress />}
      {features.particles && <Embers />}

      {/* Atalho de teclado obrigatório para navegação por teclado */}
      {chrome && (
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4
                     focus:z-100 focus:rounded-full focus:bg-electric
                     focus:px-5 focus:py-3 focus:text-sm focus:font-medium
                     focus:text-white"
        >
          Pular para o conteúdo
        </a>
      )}

      <ScrollManager />
      {chrome && <Header />}

      <main id="conteudo">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/links" element={<Links />} />
            <Route path="/prompts" element={<Prompts />} />
            <Route path="/politica-de-privacidade" element={<Privacy />} />
            <Route path="/termos-de-uso" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {chrome && <Footer />}
      {isHome && <WhatsAppFab />}
    </>
  );
}
