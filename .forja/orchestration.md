# Orchestration: papéis, agentes e modelos

A Forja divide o trabalho em **papéis**. Um único agente pode fazer todos em sequência. Se a ferramenta tiver subagentes ou agentes paralelos (Claude Code, Codex, Antigravity, Cursor e outros), cada papel pode rodar separado.

**Por tamanho:** `small` usa um agente só, sem papéis; `medium` usa os papéis em sequência; `large` usa os papéis com paralelismo. Em tipos sem interface (`api`, `cli`) o papel Designer não existe.

**Pelo cabeçalho `agents`:** `single` força um agente em sequência; `parallel` pede paralelismo; `auto` decide pelo tamanho e pelo que a ferramenta suporta.

## Papéis
| Papel | Faz | Lê | Escreve | Modelo sugerido |
|---|---|---|---|---|
| Analyst | spec, histórias, critérios de aceite, dúvidas | project.md | docs/spec.md, docs/stories/, docs/content.md, docs/questions.md | forte (raciocínio) |
| Architect | ADRs, modelo de dados, plano | spec | docs/adr/, docs/data-model.md, docs/plan.md | forte |
| Designer | tokens e prévia a partir do público e da direção escolhida | project.md (Público-alvo, Visual) | design/ | médio |
| Planner | quebra em tarefas pequenas com dependências | spec, plan | docs/tasks.md | médio |
| Implementer | testes primeiro, depois código | história, tarefa, AGENTS.md | código, testes | rápido ou médio |
| Test reviewer | confere se cada critério tem teste e se o teste prova o critério | história, testes | comentário de revisão | forte |
| Security reviewer | aplica security.md ao diff | diff, security.md | achados com severidade | forte |

Use o modelo mais forte onde um erro custa caro (requisito, arquitetura, segurança, revisão) e o mais rápido no trabalho mecânico. O usuário pode fixar modelos na seção **Técnico** do `project.md`; se não fixar, siga a coluna acima com os modelos disponíveis na ferramenta.

## Ordem e paralelismo
1. Analyst (sozinho: tudo depende dele), incluindo `clarify`: as perguntas ao usuário são feitas antes de qualquer outro papel começar.
2. Architect e Designer **em paralelo**.
3. Planner.
4. Implementers **em paralelo**, só em tarefas sem dependência entre si e que não mexem nos mesmos arquivos. Cada um num branch ou worktree próprio quando possível.
5. Test reviewer e Security reviewer **em paralelo**, sobre cada PR.

## Regras de passagem
- Cada papel só começa quando o anterior deixou seus arquivos no repositório. Nada é passado só "de memória".
- Um papel nunca edita arquivo de outro papel; se discordar, registra em `docs/questions.md`.
- **Trilha `low`:** os papéis seguem direto, pausando só na etapa `clarify` para o usuário responder as perguntas; os revisores rodam e corrigem sozinhos.
- **Trilha `high`:** use os 3 portões do `workflow.md`: depois do Analyst; depois de Architect, Designer e Planner juntos; e depois de cada PR. Os revisores só apontam; quem aprova é o humano.

## Sem suporte a vários agentes
Faça os papéis em sequência, na mesma ordem, e no início de cada um declare "Role: <nome>" para manter o foco.
