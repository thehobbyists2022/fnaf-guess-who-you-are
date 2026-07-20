# Contributing

Thanks for helping improve FNaF Guess WHO YOU ARE.

## Before you begin

- Search existing issues before opening a new one.
- Use an issue template for bugs or feature ideas.
- Keep proposals factual; do not claim unverified usage, popularity, history, or affiliations.
- Discuss changes to questions, scoring, characters, artwork, or the ending before implementing them.

## Local development

Serve the repository root with a static server:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000/>. The site has no build step and no runtime dependencies.

## Validation

With Node.js 20 or later, run:

```sh
node --check script.js
node scripts/validate-static.mjs
```

Also manually verify:

1. The intro image loads and the quiz starts.
2. All 20 questions can be answered and a result image appears.
3. The music control exposes the correct state.
4. All controls work by keyboard and show focus.
5. The layout works at narrow mobile and desktop widths.
6. Reduced-motion mode avoids the strongest motion effects.

Report any check you could not perform in the pull request.

## Pull requests

Create a focused branch, use clear commit messages, and complete the pull request template. Avoid unrelated formatting, large rewrites, frameworks, or dependencies. New dependencies require a concrete maintenance and security justification.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
