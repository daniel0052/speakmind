---
status: proposed
---
# ADR 0001 — Front-end: Vite + TypeScript + Preact

## Contexto
`project.md` não define front-end. Site estático no GitHub Pages, sem back-end (BR-01), uso pessoal e simples (NFR-00), 11 telas com estado (pontos, cronômetro, revisão), mobile-first.

## Decisão
Vite + TypeScript (modo `strict`) + Preact (~4 kB, API igual à do React). Sem biblioteca de UI; CSS puro com variáveis vindas de `design/tokens.json`.

## Alternativas
1. **HTML/JS puro, sem build** — mais simples de começar, mas 11 telas com estado viram muito código manual de DOM, e sem tipos o conteúdo (src/data) quebra sem aviso.
2. **React + Vite** — mesma ergonomia, ~40 kB a mais sem ganho para este projeto.

## Consequências
- Um `npm run build` gera `dist/` estático para o Pages.
- Componentes e tipos facilitam que a IA gere e revise código.
- Dependência de Node para desenvolver.
