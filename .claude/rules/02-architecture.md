# Software Architecture

- Follow the architecture defined in `docs/ARCHITECTURE.md`.
- Respect layer boundaries — do not bypass abstraction layers.
- Keep business logic separate from infrastructure concerns.
- Use dependency injection where the stack supports it.
- New components must fit the existing architecture or require a decision log entry in `docs/DECISIONS-LOG.md`.
- Avoid circular dependencies between modules.
- Shared code belongs in a common/shared module, not duplicated across features.
