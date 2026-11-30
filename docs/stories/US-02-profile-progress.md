---
status: ready
---
# US-02 Perfil e progresso
Como Estudante, quero ver pontuação, troféus, nível, acertos e erros e mudar meu nome.
**Depende de:** `docs/content.md` › Perfil e progresso · Q-03, Q-10
- US-02.AC-1 Dado o Perfil, quando abro, então vejo pontuação, troféus, nível, total de acertos e erros.
- US-02.AC-2 Dado um nome novo válido (1–30 caracteres), quando salvo, então ele aparece em todo o app e persiste após recarregar.
- US-02.AC-3 Dado um nome vazio, quando salvo, então vejo erro e o nome anterior é mantido.
- US-02.AC-5 Dado que cumpro a condição de um troféu (C-PROF-2), quando concluo a atividade, então o troféu aparece no Perfil.
- US-02.AC-5 nota: "Mente Blindada" é concedido pela US-08 e "Mestre da Sintaxe" pela US-05; os demais são avaliados a cada mudança e ao abrir o app.
- US-02.AC-6 Dado um erro com pontuação 3, quando perco 5 pts, então a pontuação fica 0 (nunca negativa).
- US-02.AC-7 Dado meu progresso, quando toco "Exportar", então baixo um arquivo JSON; quando toco "Importar" com esse arquivo, então o progresso é restaurado.
- US-02.AC-8 Dado um arquivo inválido, quando importo, então vejo erro e o progresso atual não muda.
- US-02.AC-4 Dado um localStorage corrompido, quando abro o app, então ele não quebra e oferece reiniciar o progresso.
