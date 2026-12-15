## Git

- Create a commit automatically after every logical change. One change per commit; never
  bundle unrelated changes. Run typecheck, lint, and test first.
- Message: one sentence max, lowercase, imperative, with a Conventional Commits prefix:
  `feat:` `fix:` `docs:` `style:` `refactor:` `perf:` `test:` `build:` `ci:` `chore:` `revert:`
  - e.g. `feat: add searchContacts to hubspot client`, `test: cover slack signature expiry`
- Never commit `.env.local` or any secret. Don't push unless I ask.