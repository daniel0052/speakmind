---
status: proposed
---
# ADR 0004 — Conteúdo como dados tipados em `src/data/`

## Contexto
`docs/content.md` é a fonte da verdade do conteúdo; ele vai crescer (A1→C2).

## Decisão
Arquivos TypeScript em `src/data/` (`cards.ts`, `exercises.ts`, `exams.ts`, `readings.ts`, `games.ts`, `music.ts`, `prompts.ts`, `trophies.ts`, `points.ts`, `copy.ts`), cada um com comentário apontando a seção de `docs/content.md`. Tipos garantem formato. Conteúdo em falta = lista vazia → a tela mostra "Conteúdo pendente: docs/content.md › <seção>".

## Alternativas
1. **Gerar dados a partir do Markdown no build** — fonte única de verdade, mas exige parser e formato rígido no `.md`.
2. **JSON em `public/` carregado por fetch** — permite carregar sob demanda, mas sem checagem de tipo.

## Consequências
Mudou o `content.md` → atualizar o `src/data/` correspondente (regra no AGENTS.md). Se o volume crescer muito, migrar para a alternativa 2 por nível (NFR-04).
