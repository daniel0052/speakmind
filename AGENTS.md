# AGENTS.md

<!-- Projeto criado com a Forja. Na etapa "visual", o agente completa este arquivo
     com stack, comandos e regras do projeto, acima da seção "Forja". -->

## Projeto: SpeakMind
Plataforma pessoal e simples para estudar inglês por nível CEFR, com gamificação e prompts prontos para usar numa IA externa. Site estático no GitHub Pages; todo dado do aluno fica no `localStorage`.

### Stack (ADRs em `docs/adr/`)
Vite + TypeScript strict + Preact · CSS puro com tokens de `design/tokens.json` · roteamento por hash · Vitest (unitário) · Playwright (fumaça, 360px e 1280px) · GitHub Actions → GitHub Pages.

### Comandos
- `npm install` · `npm run dev` · `npm run build` · `npm run preview`
- `npm run lint` (ESLint + `tsc --noEmit`) · `npm test` (Vitest) · `npm run test:smoke` (Playwright)
- `npm run tokens`: regenera `src/styles/tokens.css` a partir de `design/tokens.json` (nunca edite o CSS gerado à mão)
- 1ª vez: `npx playwright install chromium`

### Regras do dia a dia
- **O sistema nunca chama IA nem qualquer API externa.** O Assistente IA só monta texto para o usuário copiar.
- Simplicidade acima de tudo (NFR-00): não adicione dependência sem necessidade clara.
- Sem back-end nem banco: estado em `src/store/`, chave `speakmind:v1`, sempre validado ao ler/importar; mudou o formato → nova migração.
- Regras de negócio em funções puras (`src/store/*.ts`, `features/*/*.logic.ts`) com teste unitário.
- Todo texto/item exibido vem de `src/data/`, traduzido de `docs/content.md` (comentário no topo apontando a seção). Conteúdo faltando → componente `PendingContent` com aviso visível, nunca texto inventado.
- Nunca `innerHTML`/`dangerouslySetInnerHTML`; links externos com `rel="noopener noreferrer"`.
- Cores, fontes, raios e espaços só via tokens; texto base 18px, alvos ≥ 44px, mobile-first.
- Código, nomes de arquivo e ids em inglês; interface em português.

### Trilha low (Forja)
Testes de fumaça por funcionalidade + unitários das regras; testes citam o critério (`// US-01.AC-1`). Ao terminar uma tarefa, marque em `docs/tasks.md` e rode o checklist de `docs/security.md`. `implement` só quando o usuário pedir, com o id da história.

## Forja
When asked for /forja or a Forja step (spec, clarify, decisions, plan, tasks, visual, implement <id>), read .forja/workflow.md and follow it.
If `project.md` does not exist in the project root yet, stop and tell the user (in Portuguese): open `.forja/pipeline.html` in a browser, fill it in, and save `project.md` in the project root, next to this file.
