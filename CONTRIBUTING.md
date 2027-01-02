# Contributing to CodeSnip

Thanks for your interest in improving CodeSnip. Bug reports, documentation fixes, and focused code contributions are welcome.

## Report a bug

1. Search [existing issues](https://github.com/CodeSnip-DevTeam/CodeSnip/issues) for a similar report.
2. Open an issue with the CodeSnip version, operating system, steps to reproduce, and expected versus actual behavior.
3. Remove personal snippets, credentials, and other private data from logs or screenshots.

For suspected vulnerabilities, do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## Set up the project

Prerequisites: Git, npm, and [Node.js 22.12 or later](https://nodejs.org/).

```bash
git clone https://github.com/CodeSnip-DevTeam/CodeSnip.git
cd CodeSnip
npm ci
npm start
```

## Make and verify a change

1. Fork the repository and create a focused branch.
2. Keep changes scoped to one bug fix or feature. Update the relevant README or documentation when behavior changes.
3. Before opening a pull request, check JavaScript syntax:

   ```bash
   node --check main.js
   node --check preload.js
   node --check renderer.js
   node --check q3-5.js
   ```

4. When possible, build on the target operating system:

   ```bash
   npm run dist:win
   npm run dist:mac
   npm run dist:linux
   ```

   Run only the command for the platform being tested. Windows produces a setup installer and a portable executable. Build output is written to `dist/` and should not be committed.

5. Open a pull request with a concise summary, the reason for the change, and the checks you ran. Include screenshots for visible UI changes.

## Project notes

- CodeSnip is an offline-first Electron application; user snippets and settings are stored locally.
- Do not include personal snippets, credentials, API keys, or real user data in examples or test fixtures.
- There is currently no configured automated test script in `package.json`; do not report tests as passing unless they were actually run.

## License

By contributing, you agree that your contributions are distributed under the repository's [MIT License](LICENSE).
