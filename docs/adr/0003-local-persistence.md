---
status: proposed
---
# ADR 0003 — Persistência: localStorage versionado, com validação e exportação

## Contexto
BR-01: sem banco. O `localStorage` pode ser apagado, corrompido ou editado (NFR-05, NFR-SEC-05). FR-14 exige exportar e importar.

## Decisão
- Uma chave `speakmind:v1` com um JSON `{ schemaVersion, profile, progress, reviewQueue, mistakes, examLocks, trophies, activeExam }`.
- Ao ler: `JSON.parse` com try/catch e validação manual (funções `isProgress(...)`); se inválido, oferece reiniciar (US-02.AC-4), sem quebrar.
- Migrações em `src/store/migrations.ts`, uma função por versão.
- Exportar/importar o mesmo JSON, com a mesma validação.

## Alternativas
1. **IndexedDB** — mais espaço, mas API complexa e desnecessária para alguns KB.
2. **Validação com zod** — mais expressiva, mas uma dependência a mais (NFR-00).

## Consequências
Dados ficam só no navegador; o backup é responsabilidade do usuário (botão Exportar).
