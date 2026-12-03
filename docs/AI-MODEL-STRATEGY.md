# AI Model Strategy — DeliveryPilot

## Model Allocation

| Model | API ID | Responsibility |
|-------|--------|----------------|
| Claude Opus 5.5 | `claude-opus-5-5` | Complex architecture, difficult debugging, security reviews, major technical decisions |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | Default software engineering, feature development, integrations, testing, code review |
| Claude Haiku 5.5 | `claude-haiku-5-5` | Classification, extraction, summaries, formatting, simple documentation |

## Model Selection Rules

1. **Sonnet is the default** for most development work.
2. **Haiku** for small, clearly defined, low-risk tasks (extraction, formatting, routine docs).
3. **Opus** for complex reasoning, architecture design, security analysis, and difficult problems.
4. Do not use Opus for routine edits or simple documentation.
5. Do not use Haiku for critical architecture or high-risk production decisions.
6. Do not automatically retry a failed approach using a more expensive model — diagnose the failure first, then decide if escalation is justified.
7. Keep model IDs configurable and easy to update.

## Important Distinctions

| Concept | What It Controls |
|---------|-----------------|
| **Model selection** | Which Claude model processes a task (Opus/Sonnet/Haiku) |
| **Agent responsibility** | What domain an agent covers (architecture, development, QA, etc.) |
| **Task delegation** | How the Lead Agent assigns work to specialized agents |

These are independent decisions. An agent's model preference is a default, not a fixed rule — the agent may escalate to a more capable model when the task demands it.

## API IDs vs Claude Code Aliases

- **API model IDs** (`claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`) are used in API calls and application code.
- **Claude Code model aliases** (`opus`, `sonnet`, `haiku`) are used in agent definition frontmatter and Claude Code configuration.
- These are not interchangeable. Use the correct format for the context.

## In-Application AI Features

DeliveryPilot's AI features (PM briefings, email analysis, meeting intelligence, etc.) should use:

| Feature | Recommended Model | Rationale |
|---------|-------------------|-----------|
| Daily PM Briefing | Sonnet | Moderate reasoning, structured output |
| Email action item extraction | Haiku | Simple extraction task |
| Meeting minutes generation | Sonnet | Requires understanding and summarization |
| Risk analysis | Sonnet, escalate to Opus | Depends on complexity |
| Architecture recommendations | Opus | High-impact decisions |
| Task classification | Haiku | Simple categorization |
| Report generation | Sonnet | Structured analysis and writing |
| Email reply drafts | Sonnet | Requires tone and context awareness |

## Cost Awareness

- Opus is the most expensive model — reserve it for high-value tasks.
- Haiku is the cheapest — use it wherever quality requirements allow.
- Sonnet offers the best balance of capability and cost for most work.
- Never waste tokens by repeatedly reading unchanged files or generating redundant output.
- See `docs/TOKEN-EFFICIENCY.md` for the full efficiency policy.
