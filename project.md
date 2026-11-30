---
forja: 4
project: SpeakMind
client: Eu
type: web
size: medium
track: low
risk_factors: []
spec_format: forja
agents: auto
human_reviewed: not required
created_at: 2026-11-30
---

# SpeakMind

## Resumo
Uma plataforma de aprendizado de inglês criada para preencher a lacuna entre a diversão dos aplicativos gamificados e a profundidade de um curso técnico tradicional. Enquanto apps convencionais focam na memorização superficial, este sistema entrega uma trilha de estudo estruturada, com explicações gramaticais aprofundadas e desafios técnicos, mantendo a motivação do aluno por meio de mecânicas de jogos. Todo o conteúdo pedagógico e a arquitetura do sistema são desenvolvidos com o suporte de Inteligência Artificial na etapa de criação e curadoria, permitindo construir uma base de conhecimento densa e escalável. O propósito da plataforma é levar o estudante do zero até o teto máximo de evolução teórica e prática possível sem vivência presencial — preparando-o por completo para o momento em que a imersão no mundo real se torna o único passo restante rumo à fluência.

**Problema:** Aprender de forma clara, objetiva e não cansativa. Atualmente temos algumas coisas pagas porem limitadas e as que são gratuitas são cansativas.

**Objetivo:** _A definir._ · **Prazo:** Sem prazo

**Tipo:** Web · **Tamanho:** Médio

## Conteúdo
**Status:** parcial: o usuário vai completar em docs/content.md antes das histórias que dependem dele

### Páginas ou seções
- Inicio
- Pontuação, trofeus, nivel atual, acertos e erros, mudar nome, etc.
- Prova
- Exercicios
- Leitura
- Jogos
- Revisão
- Erros

### Textos
_Pendente._

### Itens em destaque
- Nivel do aluno

### Listas
_Pendente._

### Links e contatos públicos
_Nenhum._

**Imagens e arquivos existentes:** -

## Risco
**Trilha:** BAIXA: o agente conduz sem portões de revisão; testes de fumaça.
- Nenhum fator de risco marcado

## Perfis
- **Estudante**: Uso o sistema

## Permissões
| Ação | Estudante |
|---|---|
| Memorização com cards |  |
| Provas |  |
| Exercicios |  |
| Pontuação |  |
| Revisão |  |
| Texto para leitura em inglês com tradução |  |
| Jogos |  |
| Música |  |
| Prompts prontos (aprender assunto, revisar, exercícios, prova, conversação) para o aluno copiar e usar na própria IA. O sistema nunca chama IA. |  |

## Funcionalidades
- Memorização com cards
- Provas
- Exercicios
- Pontuação
- Revisão
- Texto para leitura em inglês com tradução
- Jogos
- Música
- Prompts prontos (aprender assunto, revisar, exercícios, prova, conversação) para o aluno copiar e usar na própria IA. O sistema nunca chama IA.

## Regras de negócio
- Todo conteudo é salvo em local storage sem banco de dados.
- Caso erre questionarios, cards, provas o aluno perde nota e vai para seção "O que eu errei"
- Prova tem tempo para realizar
- Conteudo é por nivel de acordo com o padrão internacional CEFR

## Integrações
_Nenhuma._

## Perguntas e respostas
_Nenhuma._

## Técnico
| Item | Escolha |
|---|---|
| Front-end | _Não definido: o agente propõe em ADR._ |
| Back-end | _Não definido: o agente propõe em ADR._ |
| Banco de dados | _Não definido: o agente propõe em ADR._ |
| Hospedagem | Github Pages |
| Arquitetura | _Não definido: o agente propõe em ADR._ |
| Padrões | _Não definido: o agente propõe em ADR._ |
| Testes | Testes de fumaça |
| Segurança | OWASP ASVS nível 1 + controles mínimos |
| Modelos por papel | _Automático, conforme orchestration.md._ |

## Público-alvo
- **Quem:** Qualquer pessoa que queira aprender inglês
- **Faixa etária:** 18 a 50 anos
- **Contexto de uso:** Celular, casa
- **Dispositivo principal:** ambos
- **Familiaridade com tecnologia:** baixa
- **Acessibilidade:** -
- **Deve transmitir:** Algo moderno parecido o que duolingo transmite porem de forma mais adulta.

## Visual
**Direção escolhida:** _Nenhuma: o agente propõe a partir do público-alvo e do tom._
Tom: ousado · Marca/referências: -
