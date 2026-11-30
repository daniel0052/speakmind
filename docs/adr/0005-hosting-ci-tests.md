---
status: proposed
---
# ADR 0005 — Hospedagem, CI e testes

## Contexto
Hospedagem definida: GitHub Pages. Testes: fumaça (trilha low).

## Decisão
- GitHub Actions: `npm ci` → `npm run lint` → `npm test` → `npm run build` → `npm audit --audit-level=high` → deploy no Pages (só em `main`).
- Dependabot para npm e actions.
- Vitest para regras puras (pontos, revisão, troféus, validação do armazenamento).
- Playwright (Chromium, viewport 360px e 1280px) para fumaça: cada tela abre sem erro no console e a ação principal funciona.
- `vite.config.ts` com `base: '/speakmind/'`.

## Alternativas
1. **Netlify/Vercel** — permitem headers de segurança reais, mas a hospedagem foi escolhida pelo usuário.
2. **Só testes manuais** — menos setup, mas regras de pontos e revisão quebram sem aviso.

## Consequências
CSP só via `<meta http-equiv>` (Pages não aceita headers customizados).
