<div align="center">

# 🧠 SpeakMind

**Inglês técnico e estruturado, sem superficialidade.**

Do A1 ao C2 (CEFR), com explicações gramaticais de verdade, gamificação para manter o ritmo e prompts prontos para você estudar com a sua IA.

[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-F2B705?style=for-the-badge)](docs/dashboard.md)

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Preact](https://img.shields.io/badge/Preact-673AB8?style=for-the-badge&logo=preact&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

[Sobre](#-sobre) · [Funcionalidades](#-funcionalidades) · [Tecnologias](#-tecnologias) · [Como rodar](#-como-rodar) · [Estrutura](#-estrutura) · [Documentação](#-documentação)

</div>

---

## 💡 Sobre

Os aplicativos gamificados são divertidos, mas ficam na memorização superficial. Os cursos técnicos são profundos, mas cansativos. O **SpeakMind** fica no meio: uma trilha estruturada por nível **CEFR** (A1 → C2), com gramática explicada a fundo e desafios técnicos, e com pontos, troféus e jogos para manter a motivação.

O objetivo é levar o estudante do zero até o máximo que dá para evoluir sem viver o idioma presencialmente, deixando a imersão no mundo real como o único passo que falta para a fluência.

> **Sem IA dentro do app.** O SpeakMind monta prompts prontos (estudar um tema, revisar, gerar exercícios, simular prova, treinar conversação) para você **copiar e colar na IA que preferir**. O app não chama nenhuma IA nem API.

> **Sem conta e sem servidor.** Todo o seu progresso fica no navegador (`localStorage`). Use **Exportar/Importar progresso** no Perfil para fazer backup ou trocar de aparelho.

É um projeto pessoal, feito para o meu próprio estudo e aberto a quem quiser usar.

## ✨ Funcionalidades

| | Módulo | O que faz |
|---|---|---|
| 🏠 | **Início** | Mostra seu nível CEFR, a pontuação e um botão "Continuar" para seguir de onde parou |
| 🎯 | **Nivelamento** | Teste diagnóstico de 20 questões, ou começar do A1 |
| 🃏 | **Cards** | Memorização com revisão espaçada (1, 3, 7, 14 e 30 dias) |
| ✍️ | **Exercícios** | Questões por tópico com explicação gramatical completa |
| ⏱️ | **Prova de nível** | Tempo de 30 a 90 min e nota mínima por nível; passar sobe de nível (+200 pts) |
| 📖 | **Leitura** | Textos em inglês com tradução por parágrafo e perguntas de compreensão |
| 🎮 | **Jogos** | Syntax Builder, False Friend Hunter e Cloze Sprint |
| 🎵 | **Música** | Estruturas gramaticais estudadas a partir de músicas (só link oficial, sem letra completa) |
| 🔁 | **Revisão** | Fila diária do que precisa ser revisto |
| ❌ | **O que eu errei** | Tudo o que você errou, até acertar 2 vezes seguidas |
| 🏆 | **Perfil** | Pontos, troféus, acertos e erros, nome, backup |
| 🤖 | **Assistente IA** | Prompts prontos com seu nível e o tema para copiar na sua IA |

## 🛠 Tecnologias

| Camada | Escolha | Por quê |
|---|---|---|
| Interface | **Preact + TypeScript** | Leve (~4 kB), tipado e com a mesma API do React |
| Build | **Vite** | Rápido e gera um site 100% estático |
| Estilo | **CSS puro + design tokens** | Sem framework; tema claro e escuro com contraste WCAG AA |
| Dados | **localStorage** versionado | Sem banco nem servidor, com validação e migração do formato salvo |
| Testes | **Vitest + Playwright** | Regras de negócio e testes de fumaça no celular (360px) e no desktop |
| Deploy | **GitHub Actions → GitHub Pages** | Publica a cada push na `main` |

Cada escolha está justificada nos [ADRs](docs/adr/).

## 🚀 Como rodar

> ⚠️ O código ainda está sendo implementado. Os comandos abaixo passam a funcionar a partir da primeira entrega (US-01).

**Pré-requisitos:** [Node.js](https://nodejs.org/) 20 ou superior.

```bash
git clone https://github.com/daniel0052/speakmind.git
cd speakmind
npm install
npm run dev          # http://localhost:5173/speakmind/
```

### Testes

```bash
npm run lint         # ESLint + checagem de tipos
npm test             # regras de negócio (Vitest)
npm run test:smoke   # fumaça no navegador (Playwright)
```

### Build e publicação

```bash
npm run build        # gera dist/
npm run preview      # serve o build localmente
```

O GitHub Actions publica automaticamente no GitHub Pages a cada push na `main`.

## 📁 Estrutura

```text
speakmind/
├─ src/
│  ├─ features/     telas: home, profile, cards, exercises, exam, reading, games, music, review, mistakes, prompts
│  ├─ store/        estado, pontuação, revisão espaçada, troféus, persistência
│  ├─ data/         conteúdo (tradução direta de docs/content.md)
│  ├─ components/   componentes de interface reutilizáveis
│  └─ styles/       tokens e estilos base
├─ tests/           unit/ (Vitest) · smoke/ (Playwright)
├─ design/          tokens.json · preview.html
└─ docs/            spec, histórias, ADRs, plano, tarefas
```

## 📚 Documentação

| Documento | Conteúdo |
|---|---|
| [`docs/dashboard.md`](docs/dashboard.md) | Resumo do projeto em uma tela |
| [`docs/spec.md`](docs/spec.md) | Visão, requisitos e regras de negócio |
| [`docs/stories/`](docs/stories/) | Histórias com critérios de aceite |
| [`docs/content.md`](docs/content.md) | Todo o conteúdo exibido (fonte da verdade) |
| [`docs/adr/`](docs/adr/) | Decisões técnicas |
| [`docs/plan.md`](docs/plan.md) · [`docs/tasks.md`](docs/tasks.md) | Plano, fases e tarefas |
| [`design/preview.html`](design/preview.html) | Paleta, tipografia e componentes |

---

<div align="center">

Criado com a [Forja](https://github.com/daniel0052/forja).

</div>
