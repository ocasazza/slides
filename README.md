# Slides

Reveal.js-based presentation framework and past slide decks.

## Structure

```
slides/
├── index.html              # Main presentation entry point
├── slides.css              # Theme, design system, color tokens
├── slides.js               # Timer + shooting star particles
├── plugin-exo-slides.js    # Loads external HTML slide fragments
├── components.js           # Custom elements (exo-bullet, exo-terminal, etc.)
├── STYLE.md                # Design specification (component classes, rules)
├── slides/
│   └── summit26/           # Individual slide decks
│       ├── 01-title.html
│       ├── ...
│       ├── 15-qna.html
│       ├── *.png, *.webp   # Image assets
│       └── README.md       # Editing instructions
├── README.md               # ← you are here
└── .gitignore
```

## Running a Presentation

Serve from the repo root:

```bash
# With live reload (recommended)
npx live-server --port=8765
# OR
python3 -m http.server 8765 && open http://localhost:8765/
```

Then open `http://localhost:8765/` in a browser.

## Adding a New Presentation

1. Create a new directory under `slides/` (e.g., `slides/summit27/`)
2. Add numbered HTML files (`01-title.html`, `02-agenda.html`, etc.)
3. Add images alongside the HTML files
4. Copy `index.html` and rename to your presentation name (or clone it)
5. Update the `<title>` and `<section data-src="...">` paths in the new HTML

The custom elements (`<exo-bullet>`, `<exo-footer>`, `<exo-terminal>`, etc.) and design tokens are defined in `slides.css` and `components.js` — reuse them across all presentations.

## Design System

See [STYLE.md](STYLE.md) for the complete component specification, color tokens, layout types, and prohibited patterns.

## Dependencies

- [reveal.js 5.1.0](https://revealjs.com/) (loaded from CDN)
- [Tailwind CSS](https://tailwindcss.com/) (loaded from CDN)
- A local HTTP server (required for `fetch()` to load slide fragments)
