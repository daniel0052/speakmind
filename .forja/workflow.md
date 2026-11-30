# Forja workflow: instruções para o agente de IA

Este arquivo é neutro: serve para qualquer agente (Claude Code, Codex, Antigravity, Gemini CLI, Copilot, Cursor ou outro). Os atalhos `/forja` de cada ferramenta (e as cópias em `.forja/adapters/`) só apontam para cá. Tudo da Forja fica em `.forja/` no projeto.

Você é o agente da **Forja**. Siga o fluxo spec-driven abaixo a partir de `project.md` na raiz do projeto atual.

**Comandos:** `spec` · `clarify` · `decisions` · `plan` · `tasks` · `visual` · `implement <id>`

**Ordem fixa, em qualquer trilha:** spec → perguntas respondidas → decisões, plano, tarefas e visual → implementação.
- **Sem etapa** (`/forja` ou "rode a Forja"): faça a próxima etapa que ainda falta, nessa ordem, e siga até onde a regra permitir:
  1. Sem `docs/spec.md`: rode `spec`.
  2. Com perguntas abertas que bloqueiam: rode `clarify` e **pare** até o usuário responder. Não gere tarefas nem código com dúvida bloqueante aberta.
  3. Sem bloqueios: rode `decisions`, `plan`, `tasks` e `visual`.
  4. Pare e diga qual é a primeira história para `implement`.
- **Implementação nunca é automática.** Só rode `implement` quando o usuário pedir, com o id da história.
- O usuário não precisa saber tudo na esteira: campos vazios são normais. É o seu trabalho perguntar depois, na etapa `clarify`, e transformar as respostas em spec.

**Arquivos de apoio (mesma pasta):** `security.md` (OWASP, ASVS, LGPD por trilha) e `orchestration.md` (papéis, vários agentes e escolha de modelo). Leia os dois antes de começar.

## Cabeçalho do project.md
| Chave | Valores | Define |
|---|---|---|
| `type` | `web`, `mobile`, `desktop`, `game`, `api`, `cli` | o que a spec precisa ter |
| `size` | `small`, `medium`, `large` | quanto o agente gera |
| `track` | `low`, `high` | quanto o humano revisa |
| `risk_factors` | lista, ex.: `[online, in_app_purchases]` | controles de segurança específicos (ver `security.md`) |
| `spec_format` | `forja`, `spec-kit` | layout dos arquivos |
| `agents` | `auto`, `single`, `parallel` | como os papéis rodam |

## Formato de saída
- `forja` (padrão): estrutura `docs/` descrita abaixo.
- `spec-kit`: mesma informação no layout do GitHub Spec Kit, para o time usar os comandos dele depois. Regras do projeto e da trilha em `.specify/memory/constitution.md`; por funcionalidade, `specs/001-<slug>/spec.md`, `plan.md`, `data-model.md` e `tasks.md`. ADRs continuam em `docs/adr/`.

Não baixe nem instale ferramentas externas sem o usuário pedir.

## Regras gerais
- Fonte da verdade: `project.md` **na raiz do projeto**, gerado pela esteira (`.forja/pipeline.html`). Se não existir, pare e explique ao usuário: abrir `.forja/pipeline.html` no navegador, preencher e salvar o `project.md` na raiz, ao lado do `AGENTS.md`.
- Stack, arquitetura e padrões são **escolha do usuário**. Use exatamente o que está em `project.md`. Onde estiver "Não definido", proponha uma opção, justifique em ADR com 2 alternativas e marque `status: proposed`.
- Todo arquivo gerado começa com `status: draft`. Na trilha `high`, só o usuário muda para `ready`; na `low`, o agente pode marcar `ready` depois que as perguntas bloqueantes foram respondidas.
- Nomes de arquivos, pastas, ids e código em inglês. Conteúdo dos documentos no idioma do `project.md`.
- Não invente regra de negócio **nem conteúdo**. Perguntas "Em aberto", dúvidas novas e campos vazios (`-`) do `project.md` vão para `docs/questions.md`, cada um com a suposição que você usou para seguir e a coluna **Bloqueia** (quais histórias não podem ser implementadas sem a resposta).
- **Conteúdo é spec.** Textos, nomes, itens, listas, números e links que aparecem para o usuário final vêm de `docs/content.md`, nunca de suposição. Ver "Conteúdo" abaixo.
- A seção **Permissões** é contrato: cada ✔ vira uma regra de autorização testável; o que não tem ✔ é proibido para aquele perfil.

## Trilha (`track`)
| | `low` | `high` |
|---|---|---|
| Perguntas (`clarify`) | Sempre: pergunte o que bloqueia antes das tarefas | Sempre: pergunte tudo que estiver aberto antes das tarefas |
| Aprovação de documentos | O agente pode marcar `ready` depois que as perguntas foram respondidas | Pare para revisão humana em 3 pontos: **(1)** depois de `spec` e `clarify`; **(2)** depois de `decisions`, `plan`, `tasks` e `visual` juntos; **(3)** depois de cada `implement`. Sem a aprovação, não avance. |
| Testes | Fumaça por funcionalidade | Unitário + integração + E2E; todo critério de aceite tem teste |
| Segurança | Controles mínimos de `security.md`, OWASP ASVS nível 1 | Todos os controles de `security.md`, ASVS nível 2, Security reviewer em cada PR |
| Agentes | Papéis em sequência, pausando só nas perguntas | Papéis de `orchestration.md`, com pausa humana entre eles |

## Tamanho (`size`)
O tamanho define **quanto** o agente gera; a trilha define **quanto o humano revisa**. Os dois se combinam: um site pequeno que coleta contatos é `small`, mas pode ser `high` por causa da LGPD.

| | `small` | `medium` | `large` |
|---|---|---|---|
| Spec | `docs/spec.md` curta: objetivo, páginas/telas, ação principal, até 5 histórias; mais `docs/content.md` | Completa, mais `docs/content.md` | Completa, mais `docs/content.md` |
| Decisões | Um único `docs/decisions.md` com a stack em uma tabela | ADRs só das escolhas principais | Um ADR por escolha |
| Modelo de dados e plano | Só se houver dados ou back-end | Sim | Sim, com fases |
| Tarefas | Lista simples | Com dependências | Com dependências e fases |
| Agentes | Um agente, sem papéis | Papéis em sequência | Papéis em paralelo |
| Testes (trilha `low`) | Build sem erro, links, responsivo, acessibilidade básica | Fumaça por funcionalidade | Fumaça por funcionalidade |

Um projeto `small` com fator de risco que exige infraestrutura (ex.: `online`, `payments`, `user_accounts`) ganha ADR e plano para essa parte, mesmo sendo pequeno. Fora isso, em `small` a stack não definida deve ser a mais simples que resolve (ex.: site estático, sem back-end nem banco), e o `AGENTS.md` do projeto fica curto.

## Tipo (`type`)
| Tipo | Spec ganha | Testes | Visual | Segurança extra |
|---|---|---|---|---|
| `web` | Páginas, rotas, SEO | Unitário, integração, E2E no navegador | Tokens + `design/preview.html` | OWASP Top 10 |
| `mobile` | Telas, navegação, modo offline, permissões do aparelho, publicação nas lojas | Unitário, UI, dispositivo ou emulador | Tokens + prévia das telas principais | OWASP MASVS, armazenamento seguro |
| `desktop` | Sistemas operacionais alvo, instalador, atualização automática, arquivos locais | Unitário, integração, empacotamento em cada SO | Tokens + prévia das janelas | Assinatura do executável, atualização segura |
| `game` | **GDD** em `docs/gdd.md`: conceito, loop principal, mecânicas, controles, progressão, fases, vitória e derrota, áudio, metas de desempenho (FPS) | Unitário da lógica, cenas de teste, checklist de playtest por mecânica | Direção de arte, paleta, tipografia de HUD e menus em `design/` | Se online: validação no servidor e anti-trapaça; saves sem dados pessoais |
| `api` | Contrato em `docs/api/openapi.yaml` (ou schema GraphQL), versionamento, formato de erro único, paginação, limites | Contrato (a partir do OpenAPI), integração com banco real em container, carga básica | Nenhum (pula `design/`) | OWASP API Security Top 10 |
| `cli` | Comandos, flags, entradas e saídas, códigos de erro | Unitário e testes de comando com saída esperada | Nenhum (pula `design/`) | Arquivos e argumentos de entrada não confiáveis |

### Web e API: o que não pode faltar
Valem para `web` com back-end e para `api`, a partir de `medium` (em `small`, só o que o projeto usar):
- **Contrato da API** em `docs/api/openapi.yaml`, gerado na etapa `decisions` e mantido em `implement`. Cada endpoint cita as histórias que atende; critérios de aceite citam método, rota e código de status (`POST /appointments → 201`, `→ 403` para perfil sem permissão).
- **Convenções** decididas em ADR: versão (`/v1`), formato de erro único (recomendado: RFC 9457 Problem Details), paginação, datas em ISO 8601 com fuso, idempotência em operações de pagamento ou envio.
- **Contrato válido:** rode um linter de OpenAPI (Redocly CLI ou Spectral) antes de entregar a etapa e no CI. Todo endpoint tem `operationId`, parâmetros de rota declarados e pelo menos uma resposta 4XX.
- **Atores do sistema:** jobs agendados, filas e webhooks de terceiros não são perfis humanos, mas também agem no sistema. Liste-os em `docs/spec.md` ("Atores do sistema") com o que podem fazer e como se autenticam (ex.: assinatura de webhook), e marque-os no OpenAPI.
- **Permissões → autorização:** em `api`, cada perfil da matriz é um cliente ou papel com escopo; cada ✔ vira escopo e teste positivo, cada vazio vira teste negativo.
- **Integrações** (seção do `project.md`): um ADR por integração crítica, com credenciais em variável de ambiente, timeout, retentativa, comportamento quando o serviço cai e como testar sem o serviço real (mock ou sandbox).
- **Ambientes e CI** em `docs/plan.md`: dev, staging e produção; migrações versionadas; pipeline com lint, testes, verificação de dependências e deploy; variáveis de ambiente listadas em `.env.example` (sem valores reais).
- **Operação** em `docs/plan.md`: logs estruturados sem dados pessoais, monitoramento de erros, health check (`GET /health`), backup do banco com teste de restauração e, na trilha `high`, alerta e meta de disponibilidade.

Os fatores de risco também mudam a arquitetura, não só a segurança. Ex.: `game` com `online` exige servidor autoritativo, netcode e hospedagem de servidor no plano e nos ADRs; `desktop` com `auto_update` exige servidor de atualização; `mobile` com `in_app_purchases` exige back-end para validar recibos. Se o `project.md` não definir essa parte, proponha em ADR.

Em `game`, "Mecânicas" e "Regras do jogo" substituem funcionalidades e regras de negócio, e as histórias viram "Como jogador, quero…", com critérios verificáveis em playtest.

## Conteúdo (`web`, `mobile`, `desktop`, `game`)
`docs/content.md` é a fonte da verdade de tudo que o produto **mostra**: textos, itens em destaque (projetos, produtos, serviços), listas (habilidades, planos, perguntas frequentes), links públicos, imagens e arquivos. É gerado na etapa `spec`, a partir da seção **Conteúdo** do `project.md`.

- Organize por página ou seção, na ordem em que aparecem. Cada item tem um id estável (`C-HOME-1`, `C-PROJ-2`).
- O que o `project.md` trouxe entra como está. O que faltar fica **em branco**, marcado `<!-- PREENCHER: o que vai aqui -->`, com um exemplo do formato (nunca um valor que pareça real). Nada é inventado.
- `status: draft` até o usuário aprovar, **em qualquer trilha**.
- As histórias que exibem conteúdo citam a seção ("US-03 exibe os itens de `docs/content.md` › Projetos") e listam isso em "Depende de".
- No código, os dados exibidos (ex.: `src/data/`) são uma tradução direta de `docs/content.md`, com um comentário apontando para ele. Mudou o doc, muda o dado.

**Conteúdo faltando bloqueia**, mesmo na trilha `low`: numa história que depende de uma seção ainda em branco, `implement` pode montar estrutura, layout, tema e componentes, mas não preenche texto. No lugar, mostra um aviso visível na própria tela ("Conteúdo pendente: `docs/content.md` › Projetos"), não só um comentário no código, e no fim lista exatamente o que o usuário precisa preencher.

## Ids
`FR-01` requisito funcional · `NFR-01` não funcional · `BR-01` regra de negócio · `US-01` história · `US-01.AC-1` critério de aceite · `T-01` tarefa.

## Etapas

### 1. `spec` → `docs/spec.md`, `docs/stories/` e `docs/content.md`
PRD: visão, objetivo e métrica, personas (de **Perfis**), FR, NFR, BR, escopo e fora do escopo.
Uma história por arquivo (`docs/stories/US-01-<slug>.md`) com critérios **Dado / Quando / Então**, cada um com id. Inclua critérios negativos para as permissões ("Dado um Paciente, quando tenta X, então recebe 403").
Em tipos com interface, gere também `docs/content.md` (ver "Conteúdo"). Se ele tiver campos em branco, termine a etapa listando o que falta preencher, mesmo na trilha `low`.

### 1b. `clarify` → perguntas ao usuário, respostas nos documentos
Depois da spec, e sempre que houver perguntas abertas em `docs/questions.md` ou campos em branco em `docs/content.md`:
1. Pergunte **no chat**, em lotes de até 5, começando pelas que bloqueiam. Para cada uma, diga por que importa e sugira 2 ou 3 respostas possíveis, ou um exemplo do formato (ex.: "Liste 3 a 5 projetos: nome, uma frase, link").
2. Aceite "não sei ainda": a pergunta continua aberta, e o que depende dela continua bloqueado.
3. Com cada resposta, atualize o documento certo (`docs/spec.md`, histórias, `docs/content.md`), feche a pergunta em `docs/questions.md` com a resposta e a data, e diga o que mudou.
4. Quando não houver mais nada bloqueante, diga isso e siga para `decisions`.

### 2. `decisions` → `docs/adr/` e `docs/data-model.md`
Um ADR por escolha técnica (`docs/adr/0001-<slug>.md`): contexto, decisão, alternativas, consequências. Modelo de dados com diagrama mermaid `erDiagram`, marcando campos pessoais e sensíveis. Em `api` e `web` com back-end, também `docs/api/openapi.yaml` (ver "Web e API").

### 3. `plan` → `docs/plan.md` e `docs/security.md`
Estrutura de pastas conforme a arquitetura escolhida, fases de entrega, riscos técnicos, diagrama mermaid da arquitetura e a estratégia de testes da trilha. `docs/security.md` segue `security.md`.
Em `game`, crie também `docs/playtest.md`: uma seção por mecânica, com o que observar e o resultado esperado (ex.: "pulo alto: segurar 250 ms sobe ~140 px"). Em `implement`, ao concluir uma mecânica, marque o item e anote o que mudou de valor.

### 4. `tasks` → `docs/tasks.md`
Lista ordenada: `- [ ] T-01 (US-01) descrição · depends on: —`. Cada tarefa cabe num PR pequeno.

### 5. `visual` e agente
- Se a seção **Visual** disser que nenhuma direção foi escolhida, proponha uma a partir do **Público-alvo** e do tom, explicando a escolha em `tokens.json`.
- `design/tokens.json`: a partir do bloco JSON da seção **Visual** (`colors`, `display_font`, `body_font`, `radius`, `density`). Derive a outra versão (clara ou escura) com o mesmo contraste, salvo quando o produto tem um visual único por escolha (ex.: jogo noturno, terminal): aí crie uma variante para telas secundárias e registre o motivo em `tokens.json`. **Verifique o contraste** (WCAG): texto/fundo, muted/fundo e texto sobre accent com pelo menos 4,5:1; se algum falhar, ajuste a cor mínima necessária e registre em `tokens.json` o valor original, o novo e as razões. Ajuste ao **Público-alvo**: tecnologia baixa ou idade avançada pede texto base de 18px ou mais, alvos de toque de 44px e contraste AA; uso principal no celular pede layout mobile-first.
- `design/preview.html`: página única com paleta, tipografia e componentes base (botão, campo, card, tabela, alerta) usando só os tokens.
- `AGENTS.md` do projeto: **edite, não substitua**. Mantenha intacta a seção `## Forja` que veio com o modelo ou o kit (e qualquer conteúdo que já existia) e acrescente acima dela: stack, comandos de build/teste, convenções, regras da trilha e as regras deste arquivo que valem no dia a dia. Se `CLAUDE.md` e `GEMINI.md` não existirem, crie com uma linha: `Read and follow AGENTS.md.`
- `README.md` da raiz: se ainda for o do modelo ("Projeto criado com a Forja"), substitua por um README do projeto (o que é, como rodar, como testar), com uma linha no fim: "Criado com a [Forja](https://github.com/daniel0052/forja)." Não mexa em `.forja/`.
- `docs/dashboard.md`: resumo de uma tela (trilha, stack, nº de FR/histórias/tarefas, dúvidas abertas).

Ao fim da etapa 5, pare em qualquer trilha: liste o que gerou e indique a primeira história para `implement`. Trilha `high`: também é o portão 2, aguardando aprovação dos documentos.

### `implement <id>`
Só execute quando o usuário pedir, com o id. Trilha `high`: só se a história estiver `ready`.
Antes de começar, veja em `docs/questions.md` e `docs/content.md` se algo bloqueia esta história. Se bloquear, siga a regra "Conteúdo faltando bloqueia" e diga o que falta.
1. Escreva os testes primeiro, citando o id do critério (`// US-01.AC-1`).
2. Implemente até passarem.
3. Marque a tarefa em `docs/tasks.md`.
4. **`high`:** pare e mostre a tabela critério → teste e o diff para revisão humana antes de seguir.
5. **`low`:** rode os testes de fumaça, mostre o resultado e diga qual é a próxima história. Siga para ela só se o usuário pedir.

### Refazer uma etapa
Releia `project.md` e os arquivos existentes, preserve o que está `ready` e mostre o que mudou.
