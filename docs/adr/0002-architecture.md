---
status: proposed
---
# ADR 0002 — Arquitetura: SPA estática por funcionalidade, roteamento por hash

## Contexto
GitHub Pages não tem fallback de rota para SPA (recarregar `/prova` daria 404).

## Decisão
- SPA com roteamento por hash (`#/prova`), roteador próprio de ~30 linhas (sem dependência).
- Pastas por funcionalidade (`src/features/<feature>/`), com lógica pura (`*.logic.ts`, testável sem DOM) separada dos componentes.
- Estado global único (`src/store/`) com funções puras de regra de negócio (pontos, revisão, troféus) e persistência no `localStorage` (ADR 0003).
- Conteúdo em `src/data/` (ADR 0004).

## Alternativas
1. **Rotas por caminho com truque do `404.html`** — URLs mais bonitas, mas é um hack frágil.
2. **Multipágina (um HTML por tela)** — simples, mas o estado e o cronômetro da prova ficam mais difíceis de compartilhar.

## Consequências
URLs com `#`. Toda regra de negócio fica em funções puras, cobertas por testes unitários.
