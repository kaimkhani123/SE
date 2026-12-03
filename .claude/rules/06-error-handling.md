# Error Handling

- Handle errors at system boundaries (user input, external APIs, file I/O).
- Trust internal code paths — do not add defensive checks for impossible states.
- Use the language's standard error handling mechanisms (try/catch, Result types, etc.).
- Log errors with enough context to diagnose the problem.
- Never expose internal error details to end users.
- Fail fast on unrecoverable errors — do not silently swallow exceptions.
- Define custom error types for domain-specific failure cases.
- Return meaningful error messages in API responses.
