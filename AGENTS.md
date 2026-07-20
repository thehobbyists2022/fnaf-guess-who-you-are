# Agent guidance

## Project

This repository contains a static, single-page Five Nights at Freddy's fan personality quiz. `index.html` is the entry point, `styles.css` owns layout and visual styling, and `script.js` contains all question data, character traits, scoring, audio synthesis, and scene transitions. PNG files under `FNaF Game Characters/` are runtime assets. There is no framework, package manager, build step, server component, or runtime dependency.

## Run and validate

Serve the repository root with `python -m http.server 8000` and open `http://localhost:8000/`. Run all automated checks before handing off changes:

```sh
node --check script.js
node scripts/validate-static.mjs
```

Manually exercise the intro, all 20 questions, result, music toggle, and ending when the environment permits. Check representative mobile and desktop widths, keyboard-only navigation, visible focus, useful accessible names, image alternatives, and reduced-motion behavior. Report every check that could not be run; never imply that an unperformed check passed.

## Structure and conventions

- Keep runtime code in plain HTML, CSS, and JavaScript.
- Use relative asset URLs so deployment works under `/fnaf-guess-who-you-are/`.
- Prefer semantic HTML and native controls over custom interactive elements.
- Preserve the current dark purple visual identity and responsive behavior.
- Follow the existing JavaScript style unless a focused change justifies modernization.
- Update documentation and `scripts/validate-static.mjs` when structure or commands change.

## Maintenance constraints

- Preserve existing gameplay, questions, character set, scoring intent, results, artwork, audio, and jump-scare ending unless the maintainers explicitly approve a change.
- Make focused fixes; do not perform a large rewrite or add a framework.
- Do not add dependencies without a demonstrated need and explicit maintenance justification.
- Keep `ASSETS.md` current when adding or replacing images; record source, creation method, permission, attribution, and third-party rights limitations.
- Never invent metrics, users, popularity, contributors, releases, dates, project history, affiliations, features, test results, or deployment status.
- Confirm bugs from code or reproduction before changing behavior.
- Treat accessibility and responsive design checks as required for user-interface changes.
- Do not publish, merge, change repository settings, or alter legal claims without explicit authorization.
