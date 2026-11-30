// Gera src/styles/tokens.css a partir de design/tokens.json (fonte da verdade do visual).
import { readFileSync, writeFileSync } from 'node:fs';

const t = JSON.parse(readFileSync(new URL('../design/tokens.json', import.meta.url), 'utf8'));
const kebab = (s) => s.replaceAll('_', '-');
const vars = (obj, prefix) => Object.entries(obj).map(([k, v]) => `  --${prefix}${kebab(k)}: ${v};`).join('\n');
const colors = (mode) => vars(t.colors[mode], 'c-');

const css = `/* GERADO por scripts/build-tokens.mjs a partir de design/tokens.json. Não edite à mão. */
:root {
${colors('light')}
${vars(t.font_size, 'fs-')}
${vars(t.radius, 'r-')}
${vars(t.space, 's-')}
  --lh-body: ${t.line_height.body};
  --lh-heading: ${t.line_height.heading};
  --touch: ${t.touch_target_min};
  --font-display: '${t.display_font}', system-ui, sans-serif;
  --font-body: '${t.body_font}', system-ui, sans-serif;
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
${colors('dark').replaceAll('\n  ', '\n    ').replace(/^ {2}/, '    ')}
    color-scheme: dark;
  }
}
:root[data-theme='dark'] {
${colors('dark')}
  color-scheme: dark;
}
`;
writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), css);
console.log('src/styles/tokens.css atualizado');
