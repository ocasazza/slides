# Template Presentation

This is a scaffold for creating new presentations using the exo-slides framework. Copy this folder and customize it.

## Quick Start (without Nix)

```bash
# 1. Copy this template to a new presentation folder
cd ~/Repositories/ocasazza/slides
cp -r templates/summit26 my-new-presentation

# 2. Serve it locally
cd my-new-presentation
npx live-server --port=8765
# OR
python3 -m http.server 8765 && open http://localhost:8765/
```

## Quick Start (with Nix)

If you have Nix installed, use the dev server which includes live reload:

```bash
cd ~/Repositories/ocasazza/slides
nix run .#presentation
```

This starts a local server and opens the presentation in your browser. Edits to `.html` / `.css` / `.js` files auto-reload.

## Structure

```
my-new-presentation/
├── index.html          ← main file — edit title, scripts, and slide sections
├── slides/             ← one .html file per slide
│   ├── 01-title.html
│   ├── 02-agenda.html
│   └── ...
├── images/             ← local images (or use relative paths to shared assets)
└── notes.md            ← optional speaker notes
```

## Updating Paths in index.html

When you copy the template, update these path references in `index.html`:

| What | Change from | Change to |
|------|-------------|-----------|
| CSS | `../../slides.css` | `../slides.css` (if alongside) or `./slides.css` (if copied) |
| JS files | `../../slides.js` etc. | Same pattern as CSS |
| Slide data-src | `slides/summit26/01-title.html` | `slides/YOURFOLDER/01-title.html` |

## Creating a New Presentation from Scratch

1. **Copy the template**: `cp -r templates/summit26 presentations/mytalk-2026`
2. **Replace content**: Edit each `slides/NN-title.html` file
3. **Add images**: Put them in the slides folder and reference with relative paths
4. **Update index.html**: Change the `<title>`, script paths, and `data-src` attributes
5. **Test**: `npx live-server --port=8765` or `nix run .#presentation`

## Design Rules

See the [STYLE.md](../STYLE.md) for the complete design specification — component classes, color tokens, layout types, and prohibited patterns.

## Slide Layout Types

| Type | Use Case | See |
|------|----------|-----|
| Type 1 | Standard bullet slides | Agenda, overview slides |
| Type 2 | SVG diagrams | Architecture, flow diagrams |
| Type 3 | Two-column comparison | Before/after, old/new |
| Type 4 | Pipeline flow | CI/CD, process steps |
| Type 5 | Terminal walkthrough (vertical stack) | Code demos |
| Type 6 | Code example | Single-file code walkthrough |
| Type 7 | Title / Q&A | Bookend slides |
