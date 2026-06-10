# Security Policy

Never commit tokens, API keys, OAuth secrets, cookies, private keys, or production credentials.

If a token appears in chat, logs, issues, PRs, commits, screenshots, or CI output, treat it as compromised: revoke it immediately, rotate replacement credentials, audit recent activity, and never reuse it.

Current foundation rules:

- No analytics SDKs.
- No ad SDKs.
- No tracking pixels.
- No upload of private interest graph.
- No upload of search history.
- No upload of local embeddings.
- No real provider OAuth tokens until token storage is formally implemented and reviewed.
