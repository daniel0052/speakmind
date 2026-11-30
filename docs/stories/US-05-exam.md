---
status: ready
---
# US-05 Prova com tempo
Como Estudante, quero fazer uma prova do meu nível com tempo.
**Depende de:** `docs/content.md` › Prova · Q-04, Q-05
- US-05.AC-1 Dado o início da prova, quando começa, então vejo um cronômetro regressivo.
- US-05.AC-2 Dado o tempo esgotado, quando chega a zero, então a prova é encerrada e corrigida com o que foi respondido (BR-03).
- US-05.AC-3 Dado o resultado, quando há questões erradas, então perco pontos e elas vão para Erros.
- US-05.AC-5 Dado nota ≥ mínima do nível, quando a prova termina, então ganho +200 pts e subo para o próximo nível.
- US-05.AC-6 Dado reprovação, quando tento outra prova do mesmo nível antes de 24h, então vejo o tempo restante e não consigo iniciar.
- US-05.AC-4 Dado que recarrego a página no meio da prova, quando volto, então o tempo continua contando (não reinicia).
