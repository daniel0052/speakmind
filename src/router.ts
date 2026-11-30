import { useEffect, useState } from 'preact/hooks';

// ADR 0002: roteamento por hash (#/rota/param), porque o GitHub Pages não tem fallback de SPA.
export type Route = { name: string; params: string[] };

export function parseHash(hash: string): Route {
  const [name = '', ...params] = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  return { name: name || 'home', params };
}

export const href = (name: string, ...params: string[]) =>
  `#/${[name, ...params].map(encodeURIComponent).join('/')}`;

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(location.hash));
  useEffect(() => {
    const on = () => {
      setRoute(parseHash(location.hash));
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}
