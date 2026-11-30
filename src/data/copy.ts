// Fonte: docs/content.md › Geral (C-GEN-*) e Início (C-HOME-*). Mudou o doc, muda aqui.
export const COPY = {
  productName: 'SpeakMind', // C-GEN-1
  tagline: 'Inglês técnico e estruturado, sem superficialidade.', // C-GEN-2
  // C-HOME-2 ({nome}, {nivel})
  welcome:
    'Olá, {nome}! Seu nível atual é {nivel}. Continue sua trilha técnica para dominar a estrutura do idioma antes da imersão real.',
  // C-HOME-3
  firstAccess:
    'Bem-vindo ao SpeakMind. Aqui você não apenas memoriza frases soltas: você constrói o domínio técnico do inglês passo a passo. Faça o teste de nivelamento diagnóstico (20 questões) para identificarmos seu ponto de partida exato na escala CEFR (A1 a C2) ou inicie do zero absoluto.',
  // C-REV-1
  mistakesEmpty:
    'Nenhum erro pendente! Todos os pontos em que você falhou já foram revisados e dominados. Continue praticando nos exercícios ou na prova de nível.',
  reviewEmpty:
    'Tudo em dia! Você concluiu todas as revisões programadas para hoje. Volte amanhã para fortalecer sua curva de retenção ou avance em novos tópicos na trilha.',
} as const;

// C-GEN-3: itens do menu, na ordem do content.md.
export const MENU = [
  { route: 'home', label: 'Início' },
  { route: 'perfil', label: 'Perfil' },
  { route: 'cards', label: 'Cards' },
  { route: 'exercicios', label: 'Exercícios' },
  { route: 'prova', label: 'Prova' },
  { route: 'leitura', label: 'Leitura' },
  { route: 'jogos', label: 'Jogos' },
  { route: 'musica', label: 'Música' },
  { route: 'revisao', label: 'Revisão' },
  { route: 'erros', label: 'Erros' },
  { route: 'assistente', label: 'Assistente IA' },
] as const;
