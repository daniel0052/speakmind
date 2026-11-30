# Como contribuir

Obrigado pelo interesse. A Forja é só HTML, Markdown e JavaScript sem dependências: não há build nem instalação.

> Para **usar** a Forja num projeto seu, não faça fork nem clone: use **Use this template** (veja o README). Fork e clone são para contribuir com a própria Forja, via pull request.

## Onde mexer
| Quero mudar… | Arquivo |
|---|---|
| O que o agente gera, etapas, portões | `.forja/workflow.md` |
| Controles de segurança, fatores de risco | `.forja/security.md` (e a lista `TYPE_RISK_FACTORS` em `.forja/pipeline.html`) |
| Papéis e modelos | `.forja/orchestration.md` |
| Perguntas, etapas e prompts da esteira | `.forja/pipeline.html` |
| Página inicial | `.forja/index.html` (e o branch `gh-pages`) |
| Suporte a uma nova ferramenta de IA | `.forja/adapters/<ferramenta>/`, a pasta da ferramenta na raiz e a lista `TOOLS` em `.forja/pipeline.html` |

## Convenções
- Nomes de arquivos, pastas, funções, ids e chaves em inglês; textos para o usuário em português.
- As instruções em `.forja/` são neutras: nada que só funcione numa LLM específica.
- Se mudar o formato do `project.md`, suba o número em `forja:` no `buildMarkdown` da esteira, atualize `.forja/workflow.md` e registre no `CHANGELOG.md`.

- A raiz do repositório é o esqueleto que os projetos recebem: só ponha ali o que todo projeto novo deve ter.
- Mudou `.forja/index.html`, `.forja/pipeline.html` ou as instruções? Atualize também o branch `gh-pages`, de onde sai o site.

## Testar
1. Abra `.forja/pipeline.html` no navegador e passe pelos tipos e tamanhos que sua mudança afeta. O console não pode ter erros.
2. Para mudanças no workflow, rode a Forja num projeto de teste com pelo menos um agente e descreva o resultado no PR.

## Pull requests
Um assunto por PR, explicando o problema e como testou. Para mudanças grandes, abra uma issue antes.
