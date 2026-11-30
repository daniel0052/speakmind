---
status: proposed
---
# ADR 0007: Banco de exercícios lido direto do `docs/content.md`

## Contexto
O ADR 0004 copia o conteúdo de `docs/content.md` para `src/data/`. Com o banco de exercícios crescendo para centenas de itens, manter duas cópias gera divergência e retrabalho.

## Decisão
O bloco entre `<!-- EXERCISES:START -->` e `<!-- EXERCISES:END -->` em `docs/content.md` é lido no build (`import ...content.md?raw`) e interpretado por `parseExercises` em `src/data/exercises.ts`. Formato de uma linha: `- id | tópico | enunciado | A / B / C / D | letra | explicação`. Linha mal formatada quebra o build e os testes; um teste também confere que todo tópico existe e que os ids são únicos.

## Alternativas
1. **Cópia manual em TypeScript (ADR 0004)**: tipada, mas duplica centenas de itens.
2. **JSON separado em `public/`**: carregado sob demanda, mas tira o conteúdo do `content.md`, que é a fonte da verdade.

## Consequências
Editar exercícios = editar só o `docs/content.md`. O `content.md` inteiro entra no bundle (~30 kB gzip estimado hoje). Se passar de ~200 kB, dividir em arquivos por nível com import dinâmico (NFR-04).
