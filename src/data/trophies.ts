// Fonte: docs/content.md › Perfil e progresso (C-PROF-2).
export const TROPHIES = [
  { id: 'first-steps', name: 'Primeiros Passos', condition: 'Concluir o teste de nivelamento ou a primeira lição.' },
  { id: 'surgical-precision', name: 'Precisão Cirúrgica', condition: 'Acertar 20 exercícios seguidos sem nenhum erro.' },
  { id: 'shielded-mind', name: 'Mente Blindada', condition: 'Zerar a fila de revisão espaçada por 7 dias consecutivos.' },
  { id: 'grammar-architect', name: 'Arquiteto Gramatical', condition: 'Concluir 100% dos tópicos de um nível CEFR.' },
  { id: 'syntax-master', name: 'Mestre da Sintaxe', condition: 'Atingir nota máxima (100%) em uma Prova de Nível.' },
  { id: 'error-hunter', name: 'Caçador de Erros', condition: 'Corrigir e dominar 50 questões registradas na aba Erros.' },
  { id: 'technical-polyglot', name: 'Poliglota Técnico', condition: 'Alcançar o nível C1 na plataforma.' },
] as const;
export type TrophyId = (typeof TROPHIES)[number]['id'];
