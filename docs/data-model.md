---
status: draft
---
# Modelo de dados (localStorage `speakmind:v1`)

Tudo fica no navegador do aluno. **Campo pessoal:** só `Profile.name` (apelido livre, sem e-mail nem outro identificador). Nenhum dado sensível.

```mermaid
erDiagram
  STATE ||--|| PROFILE : has
  STATE ||--|| STATS : has
  STATE ||--o{ TOPIC_PROGRESS : tracks
  STATE ||--o{ REVIEW_ITEM : schedules
  STATE ||--o{ MISTAKE : records
  STATE ||--o{ TROPHY_UNLOCK : earns
  STATE ||--o{ EXAM_ATTEMPT : logs
  STATE ||--o| ACTIVE_EXAM : resumes

  STATE { int schemaVersion }
  PROFILE { string name "PESSOAL, 1-30 chars" string level "A1..C2" bool placementDone string createdAt }
  STATS { int score "min 0" int correct int wrong int streakCorrect int streakDays string lastStudyDate int mistakesMastered int perfectStreak }
  TOPIC_PROGRESS { string topicId string level bool completed }
  REVIEW_ITEM { string itemId string kind "card|exercise|..." int box "0..4" string dueDate int consecutiveCorrect }
  MISTAKE { string itemId string source "exercise|exam|reading|game|music" string createdAt int consecutiveCorrect }
  TROPHY_UNLOCK { string trophyId string unlockedAt }
  EXAM_ATTEMPT { string level int scorePct bool passed string finishedAt }
  ACTIVE_EXAM { string level string startedAt int durationSec json answers }
```

Regras: `examLocks` derivado de `EXAM_ATTEMPT` (reprovado há < 24h bloqueia, BR-03). `ACTIVE_EXAM.startedAt` permite retomar o cronômetro após recarregar (US-05.AC-4). `mistakesMastered` (troféu Caçador de Erros) = contador em STATS.

Conteúdo (cards, exercícios, provas…) não é dado do usuário: vem de `src/data/` (ADR 0004) e é referenciado por `itemId`.
