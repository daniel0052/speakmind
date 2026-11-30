import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import preact from '@preact/preset-vite';

// NFR-SEC-02: GitHub Pages não permite headers, então a CSP vai em <meta>.
// Só no build: o servidor de dev do Vite injeta estilos inline.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self' data:",
  "img-src 'self' data: https://i.ytimg.com",
  'frame-src https://www.youtube-nocookie.com',
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join('; ');

const cspMeta = (): Plugin => ({
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

export default defineConfig({
  base: '/speakmind/',
  plugins: [preact(), cspMeta()],
  test: { include: ['tests/unit/**/*.test.ts'] },
});
