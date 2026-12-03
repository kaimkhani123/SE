# Performance and Maintainability

- Do not optimize prematurely — measure first, optimize where it matters.
- Use appropriate data structures for the access patterns.
- Avoid N+1 query patterns in database access.
- Cache expensive computations when access patterns justify it.
- Keep the dependency tree minimal — do not add libraries for trivial tasks.
- Review bundle size impact before adding frontend dependencies.
- Write code for readability first — optimize only when profiling shows a need.
- Avoid tight coupling between modules.
- Design for testability — code that is hard to test is usually poorly structured.
