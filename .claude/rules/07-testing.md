# Testing and QA

- Write tests for every new feature and bug fix.
- Tests must be deterministic — no flaky tests allowed.
- Each test should be independent and not rely on other tests' state.
- Use descriptive test names that explain what is being tested.
- Follow Arrange-Act-Assert (or Given-When-Then) structure.
- Aim for minimum 80% line coverage on unit tests.
- Critical paths require 100% coverage.
- Do not ship code that breaks existing tests.
- Record test results in `docs/TEST-RESULTS.md`.
- Maintain the test strategy in `docs/TEST-PLAN.md`.
