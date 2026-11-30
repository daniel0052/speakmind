# Forja

**A method for building software with AI, from client scope to tested code.**

> The interface and generated documents are in Brazilian Portuguese. File names, functions, ids and keys are in English.

A browser-based pipeline turns the client conversation into a `project.md`. Any AI coding agent (Claude Code, Codex, Antigravity, Gemini CLI, Copilot, Cursor…) reads that file and generates the spec, decisions (ADRs), plan, tasks, visual tokens and then test-first code.

## Quick start
**Recommended: use the template.** Click **Use this template** on GitHub, or `gh repo create my-project --template daniel0052/forja --private --clone`. The new repository already has everything in place: Forja lives in `.forja/`, and each tool's `/forja` shortcut is where the tool expects it.

1. Open `.forja/pipeline.html` in a browser, fill in the steps and click **Baixar só o project.md**.
2. Save `project.md` in the project root, next to `AGENTS.md`.
3. Open your agent in the project folder and run `/forja` (Claude Code, Antigravity, Gemini CLI), the `forja` prompt (Copilot) or "run Forja" (Cursor, Codex, others). Then `/forja implement US-01` writes tests from acceptance criteria first, then code.

**Without GitHub:** use the pipeline at https://daniel0052.github.io/forja/ and download the project kit (.zip) at the last step.

Don't `git clone` Forja to start a project: the clone stays linked to this repository. Clone only to contribute.

On the `high` track the agent stops at three human review gates: after the spec; after decisions, plan, tasks and visual; and after each implemented story.

## Layout
- Repository root: what every new project receives (`README.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, tool shortcuts).
- `.forja/`: pipeline, home page, `workflow.md`, `security.md` (OWASP and Brazilian LGPD controls per risk factor), `orchestration.md`, adapters and docs.

## Disclaimer
Security and privacy rules are a starting point and do not replace security audits, human code review or legal advice.

## License
[MIT](LICENSE)
