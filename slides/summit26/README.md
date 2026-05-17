# Fleet DM: Developer Operations with GitHub, MDM & Beyond

**IT Summit 2026** — Olive Casazza, Systems Engineer I

## How to Work with This Presentation

### Running the Presentation

**Development mode (with live reload):**

```bash
nix run .#dev-presentation
```

Automatically reloads when you edit `.html`, `.css`, or `.js` files.

**Production mode:**

```bash
nix run .#presentation
```

Both open `http://localhost:8765/` automatically.

### Editing Slides

**⚠️ Individual `.html` files are the source of truth** — not this README!

Edit these files in `slides/`:

- `01-title.html`, `02-agenda.html`, `03-fleetdm.html`, etc.
- Each file contains one slide's HTML content
- Changes take effect immediately with dev mode's live reload

**This README is just notes and planning** — editing it won't change the actual presentation.

### Presentation Structure

The main file (`index.html`) uses reveal.js to load individual slides:

```html
<section data-src="slides/summit26/01-title.html"></section>
```

### Grafana Dashboards

Live demo slides (`09a-live-*.html`) embed Grafana dashboards via proxy on port 8444.
