---
status: ready
---
# US-07 O que eu errei
Como Estudante, quero ver tudo que errei para estudar de novo.
**Depende de:** `docs/content.md` › Revisão e Erros · Q-08
- US-07.AC-1 Dado itens errados, quando abro Erros, então vejo cada item com a resposta certa e a origem (exercício, prova, leitura, jogo, música).
- US-07.AC-2 Dado nenhum erro, quando abro Erros, então vejo o estado vazio.
- US-07.AC-3 Dado um item, quando o acerto 2 vezes seguidas na Revisão, então ele sai da lista e conta como dominado (BR-09).
  - Nota (2026-11-30): até a US-08 existir, a "Revisão" dos erros é o botão **Praticar meus erros** na própria tela (`#/erros/praticar`). A US-08 reaproveita a mesma regra (`recordMistakeResult`). Errar zera a sequência.
