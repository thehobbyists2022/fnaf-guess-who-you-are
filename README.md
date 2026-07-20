# FNaF Guess WHO YOU ARE

FNaF Guess WHO YOU ARE is a single-page fan quiz. Answer 20 personality questions and the browser compares those answers with six traits to select one of 27 included Five Nights at Freddy's characters. The game includes character artwork already stored in the repository, synthesized background music and sound effects, a spoken ending, and a jump-scare finale.

This is an unofficial fan project. It is not affiliated with or endorsed by the owners of Five Nights at Freddy's. All referenced characters and related intellectual property belong to their respective owners.

## Play online

Expected GitHub Pages URL: <https://thehobbyists2022.github.io/fnaf-guess-who-you-are/>

The live URL only works after GitHub Pages has been enabled for this repository and a deployment has completed successfully. The URL is not a claim that a deployment is currently available.

## Features

- 20-question personality quiz
- Trait-based matching across 27 included characters
- Responsive single-page interface
- Included character and ending artwork
- Browser-generated music, sound effects, and optional speech synthesis
- Keyboard navigation, visible focus states, semantic progress information, and reduced-motion support

## Run locally

No installation or build step is required. Clone the repository, then serve its root with any static file server:

```sh
git clone https://github.com/thehobbyists2022/fnaf-guess-who-you-are.git
cd fnaf-guess-who-you-are
python -m http.server 8000
```

Open <http://localhost:8000/>. Opening `index.html` directly may work, but a local server more closely matches GitHub Pages. Audio starts only after browser interaction, as required by modern browser autoplay policies.

## Technology

- Semantic HTML5
- CSS3, including responsive and reduced-motion media queries
- Vanilla JavaScript and Web Audio API
- Static PNG assets
- Node.js validation script used by GitHub Actions; it is not required to play the game

## Project structure

```text
.
├── index.html                 # Application entry point and page structure
├── styles.css                # Visual design and responsive behavior
├── script.js                 # Quiz data, scoring, audio, and scene control
├── FNaF Game Characters/     # Character, introduction, and ending images
├── ASSETS.md                 # Image provenance and redistribution terms
├── scripts/validate-static.mjs
└── .github/                  # Contribution templates and validation workflow
```

All runtime links are relative, so the project works from the GitHub Pages subpath `/fnaf-guess-who-you-are/` as well as from a local server root.

## Validation

Requires Node.js 20 or later:

```sh
node --check script.js
node scripts/validate-static.mjs
```

The static validator checks required HTML structure, basic accessibility attributes, JavaScript syntax invocation in CI, local `src`/`href` references, character image declarations, and unexpected root-relative runtime paths.

## Accessibility

The interface supports standard keyboard controls, visible focus indicators, a skip link, semantic sections and headings, an accessible progress bar, descriptive image alternatives, and `prefers-reduced-motion`. Audio can be toggled at any time. The jump-scare ending contains sudden imagery and sound; users sensitive to these effects should use caution.

Accessibility improvements are welcome. Please include keyboard, narrow-screen, and reduced-motion checks with relevant changes.

## Roadmap

- Add automated end-to-end coverage for the complete quiz flow
- Expand accessibility testing with multiple browsers and assistive technologies
- Improve non-spoiler content warnings and user controls while preserving the game concept
- Document artwork provenance and permissions where maintainers can verify them

These are proposed directions, not promises or existing features.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request. Keep changes focused, preserve the current questions, matching behavior, results, artwork, and visual identity unless a proposal has been discussed first.

## Security

Please do not disclose suspected vulnerabilities in a public issue. Follow the private reporting process in [SECURITY.md](SECURITY.md).

## License

The project source is available under the [MIT License](LICENSE). Image provenance and the maintainer's limited redistribution permission are documented in [ASSETS.md](ASSETS.md). The MIT License and asset permission do not grant rights to third-party Five Nights at Freddy's names, characters, designs, trademarks, or other intellectual property.
