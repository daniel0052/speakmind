# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). A versão do formato do `project.md` está no campo `forja:` do cabeçalho; quando ela muda, o agente precisa da versão correspondente das instruções em `.forja/`.

## [0.4.0] - 2026-11-29

### Adicionado
- **Etapa `clarify` e ordem fixa** em qualquer trilha: spec → perguntas ao usuário no chat (em lotes, com sugestões de resposta) → decisões, plano, tarefas e visual → implementação só quando o usuário pedir. A trilha baixa deixa de seguir sozinha com suposições; ela só dispensa a aprovação de cada documento.
- **Etapa Conteúdo na esteira** (web, mobile, desktop e jogo): páginas, textos, itens em destaque, listas e links públicos. Só avança com conteúdo ou marcando "vou completar depois".
- **`docs/content.md`** como fonte da verdade do que o produto mostra. Campos faltando ficam em branco, nunca inventados; as histórias citam a seção que exibem e o código deriva os dados dele.
- **Conteúdo faltando bloqueia** a implementação das histórias que dependem dele, mesmo na trilha baixa: o agente monta estrutura e layout, mostra um aviso visível na tela e lista o que falta.
- Coluna "Bloqueia" em `docs/questions.md`.

Motivo: num portfólio gerado com o `project.md` sem conteúdo, o agente seguiu com textos de exemplo, porque conteúdo vazio virava só mais uma dúvida, sem peso de spec.

## [0.3.0] - 2026-11-29

### Alterado
- **O repositório é o esqueleto do projeto.** A raiz é o que todo projeto novo recebe pelo modelo (`README.md` de início, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.gitignore` e o atalho `/forja` de cada ferramenta); tudo da Forja foi para `.forja/`. Criar pelo modelo já entrega o projeto pronto para uso, sem passo de preparação.
- A esteira e o README explicam onde salvar o `project.md`: na raiz do projeto, ao lado do `AGENTS.md`.
- O agente troca o README de início pelo README do projeto na etapa `visual`.
- O site passa a sair do branch `gh-pages`, que não é copiado para os projetos.

### Removido
- O passo "prepare o projeto": o modelo e o kit já entregam tudo.
- Modelos de issue em `.github/ISSUE_TEMPLATE`, que seriam copiados para todo projeto novo.

## [0.2.0] - 2026-11-29

### Adicionado
- **Kit do projeto:** a última etapa da esteira baixa um `.zip` com `project.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` e `.forja/` (instruções e `adapters/`), mais só o atalho `/forja` da ferramenta escolhida. O uso cai para 3 passos: preencher, descompactar, rodar `/forja`.
- Campos de nome, problema e objetivo sempre visíveis no Resumo.
- Aviso de campos vazios antes de baixar, com link para cada etapa.
- Opção "deixar o agente propor" a direção visual.

### Alterado
- A direção visual não vem mais pré-escolhida; respostas salvas por versões antigas perdem essa marcação.
- "Prepare o projeto" (caminho sem internet) cria sempre os mesmos arquivos do kit, incluindo `CLAUDE.md`, que o Claude Code precisa para achar o `AGENTS.md`.

## [0.1.0] - 2026-11-29
Primeira versão pública. Formato do `project.md`: `forja: 4`.

### Adicionado
- Esteira (`pipeline.html`) em 8 etapas, com etapas puladas conforme tipo e tamanho.
- Tipo (`web`, `mobile`, `desktop`, `game`, `api`, `cli`), tamanho (`small`, `medium`, `large`) e trilha de risco (`low`, `high`).
- Fatores de risco comuns e por tipo, cada um ligado a controles em `agents/security.md`.
- IA na esteira por copiar e colar em qualquer LLM, ou integrada quando aberta como artefato do Claude.
- Matriz de permissões por perfil, integrações, público-alvo e seis direções visuais com verificação de contraste WCAG.
- `agents/workflow.md`: etapas `spec`, `decisions`, `plan`, `tasks`, `visual`, `implement`, com 3 portões de revisão na trilha alta.
- `agents/orchestration.md`: papéis, paralelismo e modelo por papel.
- Atalhos para Claude Code, Antigravity, Gemini CLI, Copilot e Cursor; Codex e outros via `AGENTS.md`.
- Opção de saída compatível com GitHub Spec Kit.
