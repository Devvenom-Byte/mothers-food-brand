# Accepted risks

Known issues we've decided not to fix yet, with the reason and when to recheck. Review at every milestone and on every Next.js upgrade.

| Date       | Issue                                                                 | Why accepted                                                                                                                                                                                                   | Recheck              |
| ---------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| 2026-11-03 | `postcss@8.4.31` pinned inside `next` (GHSA high, "postcss <=8.5.22") | Next.js pins this exact version internally. It only processes our own CSS at build time, never visitor input, so it isn't reachable from the site. Overriding a framework-pinned version risks build breakage. | Each Next.js upgrade |
| 2026-11-03 | `brace-expansion` / `minimatch` advisories (dev tooling)              | Dev-only dependencies of ESLint. They never ship to the site or run on the server.                                                                                                                             | Each milestone       |
