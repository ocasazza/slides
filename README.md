# Slides

Reveal.js-based presentation framework with reusable design system, tools, and past slide decks.

## Quick Start

| Tool | Command |
|------|---------|
| **Nix** (recommended) | `cd ~/Repositories/ocasazza/slides && nix run .#default` |
| **Nix shell** | `cd ~/Repositories/ocasazza/slides && nix develop && npx live-server --port=8765` |
| **Node / Homebrew** | `cd ~/Repositories/ocasazza/slides && npx live-server --port=8765` |
| **Python 3** | `cd ~/Repositories/ocasazza/slides && python3 -m http.server 8765` then open http://localhost:8765 |

Then open **http://localhost:8765** in a browser. Edits to `.html`, `.css`, and `.js` files are reflected on save (live-server auto-reloads the page).

---

## Using Nix

### Run the presentation (no install needed)

```bash
cd ~/Repositories/ocasazza/slides
nix run .#default
```

This starts a live-server on port 8765 and opens your browser — no Node, Python, or tool installation required. Nix handles all dependencies.

### Enter a dev shell

```bash
cd ~/Repositories/ocasazza/slides
nix develop
```

Inside the shell, `live-server` and other tools are on your `$PATH`. Useful for IDE integration.

### Using `just`

A `justfile` wraps common commands:

```bash
just run      # start the presentation server
just nix      # run via Nix directly
just shell    # enter the Nix dev shell
```

If you don't have `just` installed, you can install it with Nix:

```bash
nix develop  # already includes just, or:
nix shell github:casey/just --command just run
```

---

## Without Nix

### Node.js (live-server)

```bash
# Install live-server globally (one time)
npm install -g live-server

# Serve the slides
cd ~/Repositories/ocasazza/slides
live-server --port=8765
```

Or without a global install:

```bash
cd ~/Repositories/ocasazza/slides
npm init -y
npm install live-server
npx live-server --port=8765
```

### Python 3

```bash
cd ~/Repositories/ocasazza/slides
python3 -m http.server 8765
# Then open http://localhost:8765 manually
```

### Homebrew

```bash
brew install live-server
cd ~/Repositories/ocasazza/slides
live-server --port=8765
```

---

## Repository Structure

```
slides/
├── index.html               ← Main presentation entry point (summit26)
├── slides.css               ← Theme, design system, color tokens
├── slides.js                ← Elapsed timer + shooting star particles
├── plugin-exo-slides.js     ← Loads external HTML slide fragments via fetch()
├── components.js            ← Custom elements: <exo-bullet>, <exo-terminal>, etc.
├── STYLE.md                 ← Full design specification (component classes, rules)
├── flake.nix                ← Nix flake for dev shell and presentation runner
├── justfile                 ← Convenience commands (just run, just shell, etc.)
├── README.md                ← You are here
├── .gitignore
├── slides/                  ← Slide content (one directory per presentation)
│   └── summit26/
│       ├── 01-title.html
│       ├── 02-agenda.html
│       ├── ...               ← 25 slides total
│       ├── 15-qna.html
│       ├── README.md         ← Editing guide for this specific presentation
│       ├── desire-path.webp
│       ├── workflow-*.png    ← 4 image assets
│       └── README.md
└── templates/               ← Scaffolds for new presentations
    └── summit26/            ← Template derived from the existing deck
        ├── index.html       ← Cleaned-up skeleton with example slides
        ├── README.md        ← How to create a new presentation
        └── slides/          ← Example slide files demonstrating each layout type
            ├── 01-title.html
            └── 02-agenda.html
```

## Creating a New Presentation

### From the template

```bash
# Copy the template to a new presentation folder
cd ~/Repositories/ocasazza/slides
cp -r templates/summit26 slides/new-talk-2026

# Edit the new presentation
cd slides/new-talk-2026/index.html
# - Change the <title>
# - Update script src paths if needed (../../ → ../ or ./)
# - Update data-src paths in <section data-src="slides/..."> to match your folder name

# Add your slide content
code slides/new-talk-2026/slides/

# Run it
cd ~/Repositories/ocasazza/slides
nix run .#default
# or: npx live-server --port=8765
```

### From scratch with a simple structure

```
presentations/
└── my-talk/
    ├── index.html          ← copy from template
    ├── slides/
    │   ├── 01-title.html
    │   ├── 02-overview.html
    │   └── ...
    └── images/
        └── diagram.png
```

Reference slides in `index.html` with relative paths:

```html
<section data-src="slides/01-title.html"></section>
<section data-src="slides/02-overview.html"></section>
```

Image paths in HTML slides are relative to `index.html`:

```html
<img src="images/diagram.png" alt="Architecture diagram">
```

## The exo-slides Design System

All presentations use a shared design system defined in `slides.css` and `components.js`:

| Component | Usage |
|-----------|-------|
| `<exo-bullet n="01" term="Key">Description</exo-bullet>` | Numbered bullet with bold term |
| `<exo-footer cite="Name">Quote</exo-footer>` | Footer with quote attribution |
| `<exo-terminal label="Step">..code..</exo-terminal>` | Terminal-style code block |
| `<exo-phase-bar active="BUILD" done="PLAN" pending="DEPLOY,TEST">` | Phase progress indicator |
| `<exo-code block standalone>..code..</exo-code>` | Standalone code block |
| `<exo-code>..code..</exo-code>` | Inline code |

Color tokens: `text-exo` (gold accent), `text-exo-fg` (body), `text-exo-dim` (muted), `text-exo-red` / `text-exo-green` (status), `text-sdgr` (Schrödinger blue).

Full specification: [STYLE.md](STYLE.md)

## Browser Compatibility

Requires a modern browser with support for:
- ES6 custom elements (`customElements.define`)
- `fetch()` API
- CSS custom properties
- CSS `oklch()` color function (for the timer color lerp)

Tested in: Chrome 120+, Edge 120+, Safari 17+, Firefox 121+

## Contributing Presentations

1. Add your slide deck under `slides/your-talk-name/`
2. Create or update `index.html` as the entry point
3. Keep the shared JS/CSS files at repo root — don't duplicate them per presentation
4. Reference slides with `data-src="slides/your-talk-name/01-title.html"` from `index.html`

---

*Moved from `schrodinger/git-fleet` → `ocasazza/slides` on 2026-05-17*
