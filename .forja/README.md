# Forja

**Método para criar sistemas com IA, do escopo do cliente ao código testado.**

Uma esteira no navegador transforma a conversa com o cliente em um `project.md`. Um agente de IA de código (Claude Code, Codex, Antigravity, Gemini CLI, Copilot, Cursor…) lê esse arquivo e gera spec, decisões, plano, tarefas, identidade visual e, depois, código com testes. Funciona com qualquer LLM, em Windows, macOS e Linux, sem instalar nada.

![Esteira da Forja](assets/pipeline.jpg)

## Por que usar
- **Todo projeto passa pelo mesmo caminho:** escopo, regras de negócio, perfis e permissões, stack, público-alvo, visual e segurança, sempre no mesmo formato.
- **O rigor acompanha o risco:** projeto de baixo risco a IA conduz sozinha; projeto de alto risco tem portões onde você revisa spec, testes e diff.
- **Spec-driven:** cada critério de aceite vira teste antes do código, e cada decisão técnica vira ADR.
- **Tipo e tamanho mudam o resultado:** um portfólio pequeno não recebe a burocracia de um sistema grande; um jogo recebe GDD; uma API recebe contrato OpenAPI.
- **Stack livre:** linguagem, framework, banco, hospedagem e arquitetura são escolha sua. O que ficar em branco o agente propõe em ADR.

## Como usar

Há dois caminhos. Os dois terminam igual: um projeto com `project.md` na raiz e a Forja em `.forja/`.

### Caminho 1 (recomendado): criar o projeto pelo modelo
A Forja é um **repositório modelo**. O projeto já nasce pronto, com tudo no lugar.

1. **Crie o projeto.** No GitHub, **Use this template → Create a new repository**, e baixe para o seu computador. Ou, pelo terminal:

   ```bash
   gh repo create meu-projeto --template daniel0052/forja --private --clone
   ```

   O repositório novo é seu, sem o histórico da Forja e sem ligação com ela.
2. **Preencha a esteira.** Abra `.forja/pipeline.html` no navegador (duplo clique), responda as etapas e clique em **Baixar só o project.md**.
3. **Salve o `project.md` na raiz do projeto**, ao lado do `README.md` e do `AGENTS.md` (não dentro de `.forja/`).
4. **Abra seu agente de IA na pasta do projeto e rode a Forja** (tabela abaixo).

O projeto já vem assim:

```text
meu-projeto/
├─ README.md                 como começar (o agente troca pelo README do projeto)
├─ AGENTS.md  CLAUDE.md  GEMINI.md   avisam o agente que existe a Forja
├─ project.md                ← você salva aqui
├─ .forja/                   esteira, instruções e documentação da Forja
├─ .claude/ .agents/ .gemini/ .github/ .cursor/   atalho /forja de cada ferramenta
└─ .gitignore
```

> **Não use `git clone` da Forja para começar um projeto.** O clone fica ligado a este repositório (`origin`). Se já clonou, desligue antes de qualquer push: `git remote remove origin`. Use `git clone` só para contribuir com a Forja (veja [CONTRIBUTING.md](CONTRIBUTING.md)).

### Caminho 2: pelo site, sem GitHub
1. Abra **https://daniel0052.github.io/forja/**, clique em **Abrir a esteira** e responda as etapas.
2. No fim, escolha sua ferramenta de IA e clique em **Baixar kit do projeto (.zip)**.
3. Crie a pasta do projeto e descompacte o kit dentro dela. O `project.md` já vem na raiz; o kit traz `.forja/` com as instruções e só o atalho da ferramenta escolhida.

### Rodar a Forja

| Ferramenta | Como chamar |
|---|---|
| Claude Code | `/forja` |
| Antigravity | `/forja` |
| Gemini CLI | `/forja` |
| Copilot (VS Code) | prompt `forja` no chat |
| Cursor, Codex e outros | "rode a Forja" |

O agente sempre segue a mesma ordem: **gera a spec → pergunta o que faltar → gera decisões, plano, tarefas e visual → para**. Você não precisa saber tudo na esteira: o que ficou em branco ele pergunta depois, com exemplos, e só segue para as tarefas quando você responder. O código só começa quando você pedir `/forja implement US-01`.

- **Risco baixo:** depois das perguntas, o agente gera decisões, plano, tarefas e visual sem pedir aprovação.
- **Risco alto:** além das perguntas, o agente para em 3 portões para sua revisão: depois da spec; depois de decisões, plano, tarefas e visual; e depois de cada história implementada.

Na implementação, o agente escreve os testes primeiro, a partir dos critérios de aceite, e depois o código, uma história por vez. Etapas isoladas: `/forja spec`, `clarify` (perguntas), `decisions`, `plan`, `tasks` ou `visual`.

Pastas que começam com ponto podem ficar ocultas no explorador de arquivos. É normal: o agente enxerga.

## A esteira em detalhe
Até 9 etapas; as que não se aplicam ao tipo e tamanho do projeto são puladas.

1. **Tipo e risco:** web, mobile, desktop, jogo, API ou CLI; pequeno, médio ou grande; fatores de risco comuns e próprios do tipo.
2. **Resumo:** poucas linhas; a IA completa perfis, funcionalidades, regras e perguntas.
3. **Perfis e permissões:** matriz de quem pode fazer o quê.
4. **Escopo e regras:** funcionalidades, regras de negócio, integrações e respostas às perguntas da IA.
5. **Conteúdo:** páginas, textos, itens em destaque, listas e links públicos. Conteúdo é spec: o agente não inventa; o que faltar vira campo em branco em `docs/content.md` e bloqueia as telas que dependem dele.
6. **Técnico:** stack, arquitetura, formato da spec e agentes.
7. **Público-alvo:** idade, contexto, dispositivo, familiaridade com tecnologia, acessibilidade.
8. **Visual:** seis direções com prévia do seu produto e verificação de contraste.
9. **Salvar:** o `.zip` com o `project.md` e as instruções; ou só o `project.md`.

**A IA da esteira** funciona por copiar e colar: cada botão mostra um prompt para colar no ChatGPT, Gemini, Claude ou outra LLM, e um campo para colar a resposta. Também dá para preencher tudo à mão. Campos vazios são avisados antes de baixar; o agente supõe e registra cada um como dúvida.

## O que o agente gera

```text
novo-projeto/
├─ project.md          saída da esteira
├─ AGENTS.md           regras do projeto para qualquer agente
├─ .forja/             instruções da Forja
├─ docs/
│  ├─ spec.md  stories/  content.md  questions.md  dashboard.md
│  ├─ adr/  data-model.md  plan.md  security.md  tasks.md
│  ├─ api/openapi.yaml web com back-end e API
│  └─ gdd.md  playtest.md   jogos
└─ design/
   ├─ tokens.json
   └─ preview.html
```

## Estrutura deste repositório

O repositório já é o esqueleto de um projeto: a raiz é o que o projeto novo recebe, e tudo da Forja fica em `.forja/`.

```text
forja/
├─ README.md  AGENTS.md  CLAUDE.md  GEMINI.md  .gitignore   raiz pronta para o projeto
├─ .claude/ .agents/ .gemini/ .github/ .cursor/            atalho /forja de cada ferramenta
└─ .forja/
   ├─ index.html  pipeline.html   página inicial e esteira
   ├─ workflow.md                 etapas, tipo, tamanho, trilha, regras de web e API
   ├─ security.md                 OWASP, ASVS, LGPD, controles por fator de risco
   ├─ orchestration.md            papéis, vários agentes e modelo por papel
   ├─ adapters/                   cópias dos atalhos (usadas pelo kit)
   └─ README.md  CHANGELOG.md  CONTRIBUTING.md  LICENSE
```

O site (GitHub Pages) é publicado a partir do branch `gh-pages`, que tem o conteúdo de `.forja/` na raiz. Esse branch não é copiado para os projetos criados pelo modelo.

## Privacidade
A esteira roda inteira no seu navegador. As respostas ficam no armazenamento local do navegador; nada é enviado a servidores da Forja, porque eles não existem. O único recurso externo carregado são as fontes do Google Fonts. Quando você usa a IA por copiar e colar, o que vai para a LLM é só o que você colar nela.

Não coloque dados reais de pacientes, clientes ou senhas no `project.md`: ele descreve o sistema, não guarda os dados dele.

## Aviso
As regras de segurança e LGPD da Forja são um ponto de partida baseado em referências públicas (OWASP, LGPD). Elas **não substituem** auditoria de segurança, revisão de código por pessoas nem orientação jurídica. Na trilha de alto risco, a revisão humana é parte obrigatória do método.

## Convenções
Nomes de arquivos, pastas, funções, ids e chaves em inglês. Textos para o usuário e conteúdo dos documentos em português.

## Contribuir
Veja [CONTRIBUTING.md](CONTRIBUTING.md). Mudanças estão no [CHANGELOG.md](CHANGELOG.md).

## Licença
[MIT](LICENSE)
