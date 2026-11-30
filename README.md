# Projeto criado com a Forja

Este repositório nasceu do modelo **[Forja](https://github.com/daniel0052/forja)**: uma esteira que transforma o escopo do projeto em um `project.md`, e instruções para qualquer agente de IA gerar spec, decisões, plano, tarefas, visual e código com testes.

> Quando o projeto tiver forma, substitua este README pelo do seu projeto. Tudo da Forja fica em `.forja/`.

## Como começar

1. **Preencha a esteira.** Abra `.forja/pipeline.html` no navegador (duplo clique) e responda as etapas. No fim, clique em **Baixar só o project.md**.
2. **Salve o `project.md` na raiz deste projeto**, ao lado deste README e do `AGENTS.md`.
3. **Abra seu agente de IA nesta pasta e rode a Forja:**

| Ferramenta | Como chamar |
|---|---|
| Claude Code | `/forja` |
| Antigravity | `/forja` |
| Gemini CLI | `/forja` |
| Copilot (VS Code) | prompt `forja` no chat |
| Cursor, Codex e outros | "rode a Forja" |

O agente sempre segue a mesma ordem: **gera a spec → pergunta o que faltar → gera decisões, plano, tarefas e visual → para**. Você não precisa saber tudo na esteira: o que ficou em branco ele pergunta depois, com exemplos, e só segue para as tarefas quando você responder. O código só começa quando você pedir `/forja implement US-01`.

## O que já vem pronto

```text
├─ README.md                    este arquivo (troque depois)
├─ AGENTS.md  CLAUDE.md  GEMINI.md   avisam o agente que existe a Forja
├─ project.md                   ← você salva aqui (passo 2)
├─ .forja/                      esteira, instruções e documentação da Forja
├─ .claude/ .agents/ .gemini/ .github/ .cursor/   atalho /forja de cada ferramenta
└─ .gitignore
```

Pastas que começam com ponto podem ficar ocultas no explorador de arquivos. É normal: o agente enxerga. Pode apagar os atalhos das ferramentas que você não usa.

## Sobre a Forja
Documentação completa, regras de segurança e como contribuir: [`.forja/README.md`](.forja/README.md). Licença MIT: [`.forja/LICENSE`](.forja/LICENSE).
