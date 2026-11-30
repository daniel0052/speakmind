---
description: Forja - reads project.md and generates spec, ADRs, plan, tasks and visual
---
1. Read `.forja/workflow.md`, `.forja/security.md` and `.forja/orchestration.md`.
2. If the user named a step (spec, clarify, decisions, plan, tasks, visual or implement <id>), run that step. If not, run the next missing step in the order workflow.md defines.
3. Follow `workflow.md` for that step.
