# Security and Credentials

- Never hardcode secrets, API keys, passwords, or tokens in source code.
- Use environment variables for all sensitive configuration.
- Never commit `.env` files or any file containing real credentials.
- Validate and sanitize all external input.
- Use parameterized queries for all database operations — no string concatenation.
- Apply the principle of least privilege for all access controls.
- Review dependencies for known vulnerabilities before adding them.
- Log security-relevant events but never log sensitive data.
- Follow OWASP Top 10 guidelines for web applications.
