---
status: proposed
---
# ADR 0006 — Revisão espaçada por caixas fixas (Leitner)

## Contexto
BR-09, BR-10: revisão espaçada e saída de Erros após 2 acertos seguidos.

## Decisão
Sistema de caixas: intervalos `[1, 3, 7, 14, 30]` dias. Acerto → próxima caixa; erro → caixa 0 (1 dia). Fila do dia = itens com `dueDate <= hoje`, itens de Erros primeiro. Datas em ISO 8601 locais (`YYYY-MM-DD`).

## Alternativas
1. **SM-2 (Anki)** — mais preciso, mas exige nota de facilidade e é mais difícil de explicar.
2. **FSRS** — o mais preciso, porém complexo demais para NFR-00.

## Consequências
Simples de testar. Pode evoluir para SM-2 sem mudar o formato da fila (só acrescentar campos).
