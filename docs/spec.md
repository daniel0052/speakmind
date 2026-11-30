---
status: ready
---
# SpeakMind — Especificação (PRD)

## Visão
Plataforma web de aprendizado de inglês que une a motivação de mecânicas de jogo com a profundidade de um curso estruturado: trilha por nível CEFR (A1→C2), explicações gramaticais aprofundadas e desafios técnicos. O conteúdo pedagógico é produzido e curado com apoio de IA **na etapa de criação** e publicado como conteúdo estático.

## Problema
Aprender inglês de forma clara, objetiva e não cansativa. Opções pagas são limitadas; as gratuitas são cansativas.

## Objetivo e métrica
Ferramenta pessoal e simples para o próprio autor estudar inglês com apoio de prompts prontos para IA; aberta a quem quiser usar. Métrica: uso contínuo pelo autor (sequência de dias de estudo e progresso de nível CEFR), medido só localmente.

## Personas
| Perfil | Descrição |
|---|---|
| Estudante | Principalmente o próprio autor; também qualquer pessoa de 18 a 50 anos que quer aprender inglês, familiaridade baixa com tecnologia, usa celular e computador, em casa. |

Não há administrador nem professor: o conteúdo é publicado junto com o código.

## Atores do sistema
Nenhum (sem back-end, jobs ou webhooks).

## Requisitos funcionais
| Id | Requisito | História |
|---|---|---|
| FR-01 | Tela Início com nível atual, progresso e atalho para continuar a trilha | US-01 |
| FR-02 | Perfil: pontuação, troféus, nível CEFR, acertos e erros, mudar nome | US-02 |
| FR-03 | Memorização com cards (frente/verso, marcar acerto/erro) | US-03 |
| FR-04 | Exercícios por nível e tópico, com explicação gramatical | US-04 |
| FR-05 | Provas com tempo limite | US-05 |
| FR-06 | Textos de leitura em inglês com tradução | US-06 |
| FR-07 | Seção "O que eu errei" com todo item errado | US-07 |
| FR-08 | Revisão do conteúdo já estudado | US-08 |
| FR-09 | Jogos de vocabulário/gramática | US-09 |
| FR-10 | Música (aprender com letras) | US-10 |
| FR-11 | Prompts prontos para copiar numa IA externa (estudar, revisar, exercícios, simulado, conversação) | US-11 |
| FR-14 | Exportar/importar progresso em arquivo JSON | US-02 |
| FR-13 | Troféus conforme C-PROF-2 | US-02 |
| FR-12 | Pontuação: ganha ao acertar, perde ao errar (BR-02) | US-02, US-03, US-04, US-05 |

## Regras de negócio
| Id | Regra |
|---|---|
| BR-01 | Todo dado do aluno é salvo no `localStorage` do navegador; não há banco de dados. |
| BR-02 | Ao errar exercício, questionário ou prova, o aluno perde pontos conforme `docs/content.md` › C-PROF-3 e o item vai para "O que eu errei". Card errado: 0 pts e volta à fila de revisão, não vai para Erros. Pontuação nunca fica abaixo de 0. |
| BR-03 | Prova tem tempo por nível (C-EXAM-1); ao acabar o tempo, é encerrada e corrigida com o que foi respondido. Reprovação: 0 pts e nova tentativa só após 24h. Aprovação: +200 pts e sobe de nível. |
| BR-04 | Conteúdo organizado por nível CEFR (A1, A2, B1, B2, C1, C2). |
| BR-05 | Pontos por atividade em C-PROF-3; troféus em C-PROF-2. |
| BR-06 | Primeiro acesso: teste de nivelamento (20 questões) ou começar do A1. |
| BR-07 | O Assistente IA só monta prompts para o aluno copiar numa IA externa; o app não chama IA. |
| BR-09 | Item sai de "O que eu errei" ao ser acertado 2 vezes seguidas na Revisão. |
| BR-10 | Revisão espaçada: intervalos 1, 3, 7, 14, 30 dias; erro volta para 1 dia. |
| BR-08 | Música: só player/link oficial e exercícios próprios; nenhuma letra integral hospedada. |

## Requisitos não funcionais
| Id | Requisito |
|---|---|
| NFR-00 | Simplicidade: o sistema deve ser o mais simples possível; nenhuma dependência ou infraestrutura além do necessário. |
| NFR-01 | Site estático hospedado no GitHub Pages; funciona sem servidor. |
| NFR-02 | Mobile-first; usável de 360px a desktop. |
| NFR-03 | Acessibilidade: texto base ≥ 18px, alvos de toque ≥ 44px, contraste WCAG AA (público com familiaridade baixa com tecnologia). |
| NFR-04 | Carregamento inicial < 3s em 4G; conteúdo por nível carregado sob demanda. |
| NFR-05 | Dados locais versionados (migração de esquema do `localStorage` sem perder progresso). |
| NFR-06 | Idioma da interface: português; conteúdo de estudo em inglês. |
| NFR-SEC-01 | Saída escapada; nenhum conteúdo inserido como HTML sem sanitizar (OWASP Top 10 A03, ASVS 5.3). |
| NFR-SEC-02 | Cabeçalhos/CSP via `<meta http-equiv>` (GitHub Pages não permite headers customizados); HTTPS (ASVS 14.4). |
| NFR-SEC-03 | Dependências fixadas e auditadas no CI (`npm audit`/Dependabot) (A06). |
| NFR-SEC-04 | Nenhum segredo (ex.: chave de API de IA) no código do front (ASVS 2.10, LLM Top 10). |
| NFR-SEC-05 | Dados do `localStorage` validados ao ler (esquema), tratados como não confiáveis. |

## Escopo
Páginas: Início, Perfil/Progresso, Prova, Exercícios, Leitura, Jogos, Revisão, Erros, Cards, Música, Assistente IA.

## Fora do escopo
Qualquer chamada a IA ou API de IA pelo sistema (a IA é sempre externa, usada pelo aluno ao colar o prompt), planos/assinaturas, contas de usuário, login, sincronização entre dispositivos, pagamento, back-end, painel de administração, conversação por voz.

## Pendências
Ver `docs/questions.md` e campos em branco em `docs/content.md`.
