# Token Efficiency Policy — DeliveryPilot

## Principles

Token usage directly affects cost and response quality. Use tokens deliberately.

## Rules

### Context Management

- Keep `CLAUDE.md` concise — reference detailed docs instead of duplicating content.
- Do not copy the same rules into multiple files.
- Load only files relevant to the current task.
- Use targeted file reads and searches — do not read the entire repository repeatedly.
- Do not repeatedly summarize unchanged context.

### Agent Communication

- Keep agent instructions focused on their specific responsibility.
- Request concise, structured reports from agents.
- Avoid unnecessary explanations and excessive code output.
- Do not generate documentation that duplicates existing content.

### Prompt Design (In-App AI Features)

- Use prompt caching for repeated context (system prompts, project data).
- Structure prompts to minimize input tokens while preserving quality.
- Use Haiku for simple extraction/classification before escalating to Sonnet.
- Batch related AI operations where possible.

### What NOT to Cut

- Do not reduce token usage by skipping tests, security checks, or code review.
- Do not truncate error messages or stack traces needed for debugging.
- Do not omit acceptance criteria validation.

## End-of-Task Reporting

Every task completion must include:

1. **Work completed** — What was done.
2. **Files changed** — List of modified files.
3. **Tests executed** — What was tested and results.
4. **Outstanding issues** — Anything unresolved.
5. **Recommended next step** — What to do next.

Keep this report concise. Do not claim exact token savings unless actual usage data is available.
