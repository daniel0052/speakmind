---
status: draft
---
# Plano técnico

## Arquitetura
```mermaid
flowchart LR
  U[Estudante - navegador] --> R[Roteador hash]
  R --> F[features/*  telas Preact]
  F --> L[*.logic.ts  regras puras]
  F --> D[src/data  conteúdo de docs/content.md]
  L --> S[store  estado + validação + migrações]
  S <--> LS[(localStorage speakmind:v1)]
  S <--> X[Exportar/Importar JSON]
  F -. copiar prompt .-> IA[IA externa do usuário]
```
O app nunca chama rede além do próprio site (CSP `connect-src 'self'`). Embeds do YouTube só em Música (`frame-src https://www.youtube-nocookie.com`).

## Estrutura de pastas
```text
src/
  main.tsx  app.tsx  router.ts
  store/        state.ts  storage.ts  validate.ts  migrations.ts  scoring.ts  review.ts  trophies.ts
  data/         copy.ts points.ts trophies.ts topics.ts cards.ts exercises.ts exams.ts readings.ts games.ts music.ts prompts.ts
  features/     home/ profile/ cards/ exercises/ exam/ reading/ mistakes/ review/ games/ music/ prompts/
  components/   Button Card Question Timer PendingContent Nav ...
  styles/       tokens.css (gerado de design/tokens.json) base.css
tests/
  unit/         *.test.ts (Vitest)
  smoke/        *.spec.ts (Playwright)
```

## Fases
| Fase | Entrega | Histórias |
|---|---|---|
| 0 Fundação | projeto, CI/deploy, tokens, layout, roteador, store | — |
| 1 Núcleo | Início + nivelamento, Perfil, Exercícios, Erros, Revisão | US-01, US-02, US-04, US-07, US-08 |
| 2 Estudo | Cards, Prova, Leitura | US-03, US-05, US-06 |
| 3 Extras | Jogos, Música, Assistente IA | US-09, US-10, US-11 |

## Ambientes e CI
- **dev:** `npm run dev` (Vite). **produção:** GitHub Pages via Actions em push na `main`. Sem staging (uso pessoal; o preview do PR é o `npm run preview` local).
- Pipeline: lint (ESLint + `tsc --noEmit`) → Vitest → build → Playwright fumaça contra `vite preview` → `npm audit --audit-level=high` → deploy.
- Sem variáveis de ambiente nem segredos (`.env.example` não é necessário).
- Dependabot semanal.

## Operação
Sem servidor: sem logs, health check nem backup de banco. O backup é o botão Exportar (FR-14). Erros de leitura do armazenamento mostram tela de recuperação.

## Estratégia de testes (trilha low)
- **Unitário (Vitest):** pontuação (mínimo 0), revisão espaçada, saída de Erros, troféus, bloqueio de 24h, validação/migração do armazenamento, montagem de prompts.
- **Fumaça (Playwright, 360px e 1280px):** cada rota abre sem erro no console; ação principal de cada história; sem rolagem horizontal; axe-core sem violações sérias.
- Testes citam o critério (`// US-05.AC-2`).

## Riscos técnicos
| Risco | Mitigação |
|---|---|
| Usuário limpa o navegador e perde tudo | Exportar/Importar; aviso no Perfil com data do último backup |
| Cronômetro da prova manipulado ou reiniciado ao recarregar | `startedAt` salvo; tempo calculado por relógio, não por contador (uso pessoal: manipulação aceita) |
| Conteúdo cresce e pesa o bundle | Import dinâmico por nível (NFR-04); migrar para JSON em `public/` (ADR 0004) |
| Embed do YouTube indisponível/bloqueado | Link externo como alternativa |
| Mudança do formato salvo | `schemaVersion` + migrações testadas |
