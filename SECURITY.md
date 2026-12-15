# Security policy

Please use GitHub's private reporting flow for anything that may affect the confidentiality, integrity, or availability of the plugins, Agent XIV, or the computer they run on. Open a [private vulnerability report](https://github.com/tyrannyme/ffxiv/security/advisories/new) with the commit you built, impact, reproduction steps, and any suggested mitigation. Do not open a public issue for a suspected vulnerability.

Use [GitHub Issues](https://github.com/tyrannyme/ffxiv/issues) for reproducible non-security bugs.

There are no numbered releases. Security fixes go to the latest `main`, so check that the problem is still there before you report it.

Reports we especially want:

- a web page or another computer reaching Agent Bridge's HTTP API or Agent XIV, which should only answer programs on your own computer
- a phone button or ntfy message that makes XIV ntfy do something you weren't offered
- a game chat message, wiki page, or other text that makes Agent XIV act in the game without you asking
