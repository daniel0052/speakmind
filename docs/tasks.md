---
status: draft
---
# Tarefas

## Fase 0 — Fundação
- [x] T-01 (—) Criar projeto Vite + Preact + TS strict, ESLint, Vitest, Playwright; `base: '/speakmind/'` · depends on: —
- [x] T-02 (—) CI no GitHub Actions (lint, testes, build, audit, deploy Pages) + Dependabot · depends on: T-01 — *workflow criado; validar no 1º push (Pages precisa de Source = GitHub Actions)*
- [x] T-03 (—) `tokens.css` a partir de `design/tokens.json`, `base.css`, componentes base (Button, Card, Alert, PendingContent) · depends on: T-01
- [x] T-04 (—) Roteador por hash, layout com navegação mobile/desktop, CSP meta · depends on: T-03
- [x] T-05 (US-02) Store: tipos, `storage.ts` com validação, migrações, tela de recuperação de dados corrompidos · depends on: T-01
- [x] T-06 (US-02) `scoring.ts` (tabela C-PROF-3, mínimo 0) e `src/data/points.ts` · depends on: T-05

## Fase 1 — Núcleo
- [x] T-07 (US-01) `src/data/copy.ts`, `topics.ts`; tela de primeiro acesso (nome, nivelamento ou A1) · depends on: T-04, T-05
- [x] T-08 (US-01) Teste de nivelamento (20 questões, "Conteúdo pendente" se vazio) e definição do nível · depends on: T-07
- [x] T-09 (US-01) Início: boas-vindas, nível, pontuação, "Continuar" · depends on: T-07
- [x] T-10 (US-02) `trophies.ts` (regras C-PROF-2) + Perfil: estatísticas, troféus, mudar nome · depends on: T-06, T-04
- [x] T-11 (US-02) Exportar/Importar progresso · depends on: T-10
- [x] T-12 (US-04) `exercises.ts` + tela de Exercícios com explicação · depends on: T-06, T-04
- [x] T-13 (US-07) Registro de erros (`src/store/mistakes.ts`) + tela "O que eu errei" + prática dos erros · depends on: T-12
- [ ] T-14 (US-08) `review.ts` (Leitner 1/3/7/14/30, BR-09) + tela de Revisão + troféu "Mente Blindada" (reusar `Session` modo `mistakes` e `recordMistakeResult` para BR-09) · depends on: T-13

## Fase 2 — Estudo
- [ ] T-15 (US-03) `cards.ts` + Cards (virar, acertei/errei, fila de revisão) · depends on: T-14
- [ ] T-16 (US-05) `exams.ts` + Prova: cronômetro por relógio, retomar, correção, +200/subir nível, troféu "Mestre da Sintaxe" · depends on: T-12, T-13
- [ ] T-17 (US-05) Bloqueio de 24h após reprovação · depends on: T-16
- [ ] T-18 (US-06) `readings.ts` + Leitura com tradução por parágrafo e compreensão · depends on: T-06, T-04

## Fase 3 — Extras
- [ ] T-19 (US-09) Motor de jogo com tempo (60 s) + Syntax Builder · depends on: T-06, T-13
- [ ] T-20 (US-09) False Friend Hunter · depends on: T-19
- [ ] T-21 (US-09) Cloze Sprint · depends on: T-19, T-18
- [ ] T-22 (US-10) `music.ts` + Música: embed youtube-nocookie/link e exercícios · depends on: T-12
- [ ] T-23 (US-11) `prompts.ts` + Assistente IA: escolher assunto/nível, montar e copiar · depends on: T-04

## Fechamento
- [ ] T-24 (—) Fumaça completa 360px/1280px + axe em todas as rotas; README final · depends on: T-23, T-22, T-21, T-17, T-15
