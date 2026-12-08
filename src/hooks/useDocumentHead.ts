import { useEffect } from 'react';
import { absoluteUrl } from '@/config/site';

type Options = {
  title: string;
  description?: string;
  /** Impede indexação — usado em páginas legais e no erro 404. */
  noindex?: boolean;
  /** Caminho canônico; por padrão, o caminho atual. */
  path?: string;
  /**
   * Imagem de compartilhamento desta rota (URL absoluta).
   *
   * ⚠️  Vale para o Google, que executa JavaScript, e para quem abre
   *     o link. NÃO vale para o robô do WhatsApp, do Facebook ou do
   *     LinkedIn: eles leem o HTML cru, antes de o React rodar, e
   *     por isso enxergam sempre a imagem padrão do index.html. Dar
   *     prévia própria a cada rota exigiria renderizar no servidor
   *     ou pré-gerar o HTML de cada página.
   */
  image?: string;
};

function setMeta(
  selector: string,
  attr: 'name' | 'property',
  key: string,
  content: string,
) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Atualiza título, descrição, canonical e robots por rota.
 *
 * O site é uma SPA de uma página só com rotas legais acessórias, então
 * não vale o peso de uma biblioteca de head. As tags base vivem no
 * index.html — aqui só sobrescrevemos o que muda entre rotas.
 */
export function useDocumentHead({
  title,
  description,
  noindex,
  path,
  image,
}: Options) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    if (description) {
      setMeta('meta[name="description"]', 'name', 'description', description);
      setMeta(
        'meta[property="og:description"]',
        'property',
        'og:description',
        description,
      );
    }
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);

    if (image) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', image);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    }

    const href = absoluteUrl(path ?? window.location.pathname);
    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = href;
    setMeta('meta[property="og:url"]', 'property', 'og:url', href);

    let robots =
      document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, follow';
    } else if (robots) {
      robots.content = 'index, follow';
    }

    return () => {
      document.title = previousTitle;
    };
  }, [title, description, noindex, path, image]);
}
