---
status: proposed
---
# ADR 0008: Exercícios gerados por regras (drills)

## Contexto
O usuário pediu "100 exercícios para mais" por tópico, com prática acima de leitura, e exercícios de contração. Escrever milhares de exercícios à mão é lento e propenso a erro; o projeto é pessoal e o usuário não pretende curar o conteúdo.

## Decisão
- Cada tópico tem um gerador em `src/data/drills/` que combina vocabulário conferido (`vocab.ts`: sujeitos com pessoa gramatical, verbos com 3ª pessoa/passado/particípio, adjetivos com comparativo/superlativo, cenários de condicionais) com moldes de frase.
- A gramática vem dos dados (formas verbais, singular/plural), não de texto livre, e cada gerador escreve a explicação junto.
- Ids estáveis e determinísticos (`<tópico>.g.<tipo>.<chave>`), para que "O que eu errei" e a Revisão continuem apontando para o mesmo exercício entre versões.
- Exercícios de contração usam `strict: true`: o apóstrofo conta.
- Sessão = 20 exercícios sorteados do banco do tópico (`pickSession`); `#/exercicios/<tópico>/<id>` abre um exercício específico.
- Testes garantem: ≥100 por tópico, ids únicos, enunciados sem repetição no tópico, 4 opções diferentes, toda resposta aceita passa na própria correção e amostras gramaticais conferidas.

## Alternativas
1. **Gerar milhares de linhas com IA no `content.md`**: texto livre, sem garantia estrutural de concordância; revisão inviável.
2. **Gerar no runtime a cada sessão, sem ids estáveis**: mais variedade, mas quebra o histórico de erros e a revisão espaçada.

## Consequências
O banco é grande (3.200+ exercícios) sem pesar no bundle (é código). Acrescentar vocabulário em `vocab.ts` multiplica exercícios em vários tópicos. Os exercícios escritos à mão em `docs/content.md` (ADR 0007) continuam valendo e entram no mesmo sorteio.
