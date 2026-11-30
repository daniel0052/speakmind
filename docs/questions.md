---
status: ready
---
# Perguntas em aberto

| Id | Pergunta | Suposição usada | Bloqueia | Status |
|---|---|---|---|---|
| Q-01 | Qual o objetivo e a métrica de sucesso? | — | — | **respondida 2026-11-30**: ferramenta pessoal e simples do autor para aprender inglês com prompts de IA; outros podem usar |
| Q-02 | O "Prompt com IA" chama IA no app ou só mostra prompts para copiar? | — | — | **respondida 2026-11-30** (usuário + C-AI-1): o sistema **nunca** chama IA; só prompts prontos para o aluno copiar na própria IA; sem planos nem back-end. project.md corrigido |
| Q-03 | Pontos por atividade? | — | — | **respondida 2026-11-30** (C-PROF-3). Pontuação negativa: ver Q-13 |
| Q-04 | Tempo e nota mínima da prova? | — | — | **respondida 2026-11-30** (C-EXAM-1): por nível, 30–90 min, 75–85%; reprovação bloqueia nova tentativa por 24h |
| Q-05 | Como começa e sobe de nível? | Sobe ao ser aprovado na Prova de Nível | — | **respondida 2026-11-30** (C-HOME-3): teste de nivelamento de 20 questões ou começar do zero (A1) |
| Q-06 | Como funcionam os jogos? | — | — | **respondida 2026-11-30** (C-GAME-1): Syntax Builder, False Friend Hunter, Cloze Sprint |
| Q-07 | Música e direitos autorais? | — | — | **respondida 2026-11-30** (C-MUS-1): só link/player oficial e exercícios próprios; sem letra integral |
| Q-08 | Quando um item sai de "O que eu errei"? | — | — | **respondida 2026-11-30** (delegado ao agente): sai ao acertar 2 vezes seguidas na Revisão (conta como "dominado" para o troféu Caçador de Erros) |
| Q-09 | Como a Revisão escolhe o que revisar? | — | — | **respondida 2026-11-30** (delegado ao agente): repetição espaçada 1, 3, 7, 14, 30 dias; erro volta ao intervalo 1 dia; fila diária |
| Q-10 | Exportar/importar progresso? | — | — | **respondida 2026-11-30** (delegado ao agente): sim, botões Exportar/Importar (arquivo JSON) no Perfil |
| Q-11 | Matriz de permissões veio vazia. O Estudante pode tudo? | — | — | **respondida 2026-11-30**: sim, usuário único local pode tudo |
| Q-12 | Volume de conteúdo no lançamento? | — | — | **respondida 2026-11-30** (delegado ao agente): lançar com os exemplos de content.md e crescer depois |
| Q-13 | A pontuação pode ficar negativa? | — | — | **respondida 2026-11-30** (delegado ao agente): não, mínimo 0 |
| Q-14 | Card errado: content.md (0 pts, volta à fila) ou project.md (perde pts, vai para Erros)? | — | — | **respondida 2026-11-30** (delegado ao agente): vale content.md: 0 pts e volta à fila de revisão; não vai para Erros |
| Q-16 | Como o nivelamento define o nível a partir das 20 questões? | Cada questão tem um nível; o aluno "passa" por um nível com ≥ 75% de acerto nele, sem pular níveis; resultado = último nível aprovado (mínimo A1). Em `src/features/placement/placement.logic.ts` | — | assumida 2026-11-30 (não bloqueia: o nivelamento ainda não tem questões) |
| Q-17 | Quando um tópico conta como concluído ("Continuar", Primeiros Passos, Arquiteto Gramatical)? | Ao terminar uma sessão de 20 exercícios sorteados do tópico, mesmo com erros (os erros vão para "O que eu errei") | — | assumida 2026-11-30, revista no mesmo dia (banco com centenas por tópico) |
| Q-15 | Faltam no content.md: questões do nivelamento e das provas, compreensão da Leitura, exercícios das músicas, tempo dos jogos. | — | — | **respondida 2026-11-30** (delegado ao agente): telas prontas com aviso visível "Conteúdo pendente" onde faltar; tempo dos jogos padrão 60 s (configurável em src/data). Itens continuam como PREENCHER em content.md |
