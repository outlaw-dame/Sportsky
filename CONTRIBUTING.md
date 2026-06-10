# Contributing

Sportsky is documentation-led. Before implementation, every task must answer:

1. Which canonical principle governs this?
2. Which ADR governs this?
3. Which package/service owns this?
4. Is this client-phase or platform-phase?
5. Is this local-only, public, syncable, or server-owned?
6. Which content kind does this affect?
7. Which interaction model applies?
8. Which provider capabilities are required?
9. What happens if the provider does not support it?
10. What privacy boundary is involved?
11. What tests prove this works?

Run before PR:

```bash
pnpm validate
```
