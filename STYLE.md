# Slide Design System — Specification

This is the authoritative style specification for `summit26-slides.html`. Every slide MUST conform to one of the layout types defined below. No inline style overrides. No one-off font sizes. No arbitrary Tailwind values for anything covered by a component class.

## Architecture

Styling is layered:

1. **CSS component classes** (`.exo-*`) — defined in the `<style>` block. These encode the design system and are the ONLY way to apply recurring styles.
2. **Tailwind utility classes** — used ONLY for layout (flex, gap, margin between distinct elements) and for color tokens (`text-exo`, `text-exo-dim`, etc.).
3. **Inline `style` attributes** — permitted ONLY inside `<svg>` elements and on `<code>`/`<pre>` tags for `font-family`.

If you find yourself writing an arbitrary Tailwind value like `text-[0.72em]` or `tracking-[0.05em]`, you MUST either use an existing component class or create a new one.

## Component Classes

### `.exo-body`

Content container. Direct child of `<section>`. Every slide with text content uses this.

```css
.exo-body {
  text-align: left;
  max-width: 720px;
  margin: 30px auto 0;
}
```

**VIOLATIONS:**

- `text-left max-w-[720px] mx-auto mt-[30px]` — use `.exo-body` instead
- `text-left max-w-[720px] mx-auto mt-8` — use `.exo-body` instead
- Any `max-w-[720px]` on a content div — use `.exo-body` instead

### `.exo-bullet`

Numbered bullet item. Always on a `<p>` tag. Always has `class="fragment"`.

```css
.exo-bullet {
  font-size: 0.9em;
  margin-bottom: 1.25rem;
}
```

```html
<p class="fragment exo-bullet">
  <span class="text-exo font-bold">01</span>
  <span class="text-exo-dim">//</span>
  <strong class="text-exo">Key term</strong> &mdash; description
</p>
```

**Anatomy (all parts required except bold term):**

1. `<span class="text-exo font-bold">NN</span>` — zero-padded number
2. `<span class="text-exo-dim">//</span>` — separator, always `text-exo-dim`
3. `<strong class="text-exo">Term</strong>` — optional bold key term, always `text-exo`
4. `&mdash;` — em dash before description
5. Description text — inherits body color, no explicit color class needed

**VIOLATIONS:**

- `my-2` instead of `exo-bullet`
- `text-[0.9em] mb-5` instead of `exo-bullet`
- `text-[0.9em] text-exo-fg leading-relaxed mb-4` instead of `exo-bullet`
- Any `<p class="fragment">` with bullet content that doesn't use `exo-bullet`

### `.exo-footer`

Footer text. Always the last element inside `.exo-body` (or as last child of `<section>` if no `.exo-body` exists). Always has `class="fragment"`.

```css
.exo-footer {
  font-size: 0.65em;
  color: #555555;
  margin-top: 30px;
  border-top: 1px solid #333333;
  padding-top: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
```

```html
<p class="fragment exo-footer">"Quote text here." &mdash; Attribution</p>
```

**Rules:**

- Color is ALWAYS `#555555` (inherited from the class). Never yellow, green, or white.
- Always has the `border-top` separator line (inherited from the class).
- Quotes MUST be attributed. Unattributed quotes are not permitted.
- Non-quote footers should be factual statements, not slogans.

**VIOLATIONS:**

- `text-[0.85em] mt-4 text-exo font-bold uppercase tracking-[0.05em]` — use `exo-footer`
- `text-[0.82em] mt-4 text-exo-green font-bold` — use `exo-footer`
- `text-[1.05em] mt-[0.8em] text-exo font-bold` — use `exo-footer`
- `text-exo text-[0.52em] uppercase tracking-wide` — use `exo-footer`
- Any footer-like text that doesn't use `exo-footer`

### `.exo-subtitle`

Subtitle text immediately after an `<h2>`. Used on slides that need a one-line description under the heading.

```css
.exo-subtitle {
  font-size: 0.82em;
  color: #8c8c8c;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
```

```html
<h2 class="text-exo">Title</h2>
<p class="exo-subtitle">One line description.</p>
```

**VIOLATIONS:**

- `text-[0.82em] text-exo-fg uppercase tracking-[0.03em]` — use `exo-subtitle`
- `text-[0.78em] text-exo-muted` — use `exo-subtitle`
- `text-exo-muted text-sm uppercase tracking-wide` — use `exo-subtitle`

### `.exo-terminal`

Terminal/code block container.

```css
.exo-terminal {
  background: #0d1117;
  border: 1px solid #333333;
  border-radius: 6px;
  padding: 0.6em 1em;
  text-align: left;
}
```

Always used with: `class="fragment exo-terminal mx-auto my-2 max-w-[85%]"`

### `.exo-terminal-label`

Label above terminal content.

```css
.exo-terminal-label {
  color: #e8c820;
  font-size: 0.42em;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
```

**VIOLATIONS:**

- `text-exo text-[0.42em] mb-1 uppercase tracking-widest` — use `exo-terminal-label`

### `.exo-callout`

Highlighted callout box (e.g., the green "rare and easy" box on merge conflicts).

```css
.exo-callout {
  font-size: 0.8em;
  border: 1px solid;
  border-radius: 6px;
  padding: 0.4em 0.8em;
  display: inline-block;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
```

### `.exo-comparison-card`

Card used in side-by-side comparison layouts (Traditional vs GitOps, Compliance Superpower).

```css
.exo-comparison-card {
  background: linear-gradient(
    180deg,
    rgba(36, 36, 36, 0.95) 0%,
    rgba(26, 26, 26, 0.98) 100%
  );
  border: 1px solid;
  border-radius: 6px;
  padding: 1em;
}
```

### `.exo-comparison-item`

List item inside a comparison card.

```css
.exo-comparison-item {
  font-size: 0.72em;
  margin: 0.375rem 0;
  padding: 0.25rem 0;
  border-bottom: 1px solid #242424;
}
```

### `.exo-pipeline-step`

Pipeline flow diagram step box.

```css
.exo-pipeline-step {
  background: rgba(232, 200, 32, 0.08);
  border: 1px solid rgba(232, 200, 32, 0.4);
  border-radius: 6px;
  padding: 0.4em 0.7em;
  text-align: center;
  min-width: 90px;
}
```

### `.exo-phase` / `.exo-phase-active` / `.exo-phase-done` / `.exo-phase-pending`

Progress indicator pills for the PR workflow vertical slides.

```css
.exo-phase {
  padding: 0.2em 0.6em;
  border-radius: 4px;
  font-size: 0.45em;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.exo-phase-active {
  background: #e8c820;
  color: #000;
}
.exo-phase-done {
  background: #242424;
  color: #4ade80;
  border: 1px solid #333;
}
.exo-phase-pending {
  background: #242424;
  color: #555;
  border: 1px solid #333;
}
```

### `.exo-phase-bar`

The flex container for the phase indicator row.

```css
.exo-phase-bar {
  display: flex;
  justify-content: center;
  gap: 0.375rem;
  margin-bottom: 1.25rem;
}
```

## Color Tokens

| Token | Hex | Usage | Rules |
| --- | --- | --- | --- |
| `text-exo` | `#E8C820` | Headings, bullet numbers, bold terms, highlights | Primary accent only |
| `text-exo-fg` | `#E3E3E3` | Body text | Default. Rarely needs explicit use. |
| `text-exo-dim` | `#555555` | `//` separators, footers, muted text | Never on headings or emphasis |
| `text-exo-muted` | `#8C8C8C` | Subtitles, secondary descriptions | Never on primary content |
| `text-exo-red` | `#DC2626` | "Before" state, errors, conflict markers | Never on footers |
| `text-exo-green` | `#4ADE80` | "After" state, success, deploy | Never on footers |
| `text-exo-light` | `#8C8C8C` | Comparison card items (before column) | Only in comparison cards |
| `text-sdgr` | `#2C5FA8` | Schrodinger company name | ONLY on the word "Schrodinger" |
| `bg-exo-dark` | `#242424` | Card backgrounds |  |
| `border-exo-medium` | `#333333` | Borders, dividers |  |
| `bg-exo-term` | `#0d1117` | Terminal backgrounds | Only in `.exo-terminal` |

## Layout Types

### Type 1: Standard Bullet Slide

```html
<section>
  <h2 class="text-exo">Title</h2>
  <div class="exo-body">
    <p class="fragment exo-bullet">...</p>
    <p class="fragment exo-bullet">...</p>
    <p class="fragment exo-footer">...</p>
  </div>
</section>
```

Used by: FleetDM, Why Git, What is GitOps, FleetDM+GitOps, DAGs Matter, PR Audit Trail, Key Takeaways, Agenda.

### Type 2: SVG Diagram Slide

```html
<section>
  <h2 class="text-exo">Title</h2>
  <p class="exo-subtitle">Optional subtitle.</p>
  <svg><!-- inline SVG with inline attributes --></svg>
  <p class="fragment exo-subtitle">Optional annotation.</p>
</section>
```

Used by: Graph Theory, Git Commits DAG. SVG elements keep all inline attributes. No Tailwind inside SVG.

### Type 3: Comparison Slide

```html
<section>
  <h2 class="text-exo">Title</h2>
  <div class="flex gap-8 justify-center mt-4">
    <div class="fragment flex-1 max-w-[400px]">
      <h3 class="text-exo-red text-[0.85em] uppercase tracking-widest mb-2.5">
        LEFT LABEL
      </h3>
      <div class="exo-comparison-card border-exo-red">
        <p class="fragment exo-comparison-item text-exo-light">...</p>
      </div>
    </div>
    <div class="fragment flex-1 max-w-[400px]">
      <h3 class="text-exo-green text-[0.85em] uppercase tracking-widest mb-2.5">
        RIGHT LABEL
      </h3>
      <div class="exo-comparison-card border-exo-green">
        <p class="fragment exo-comparison-item text-exo-fg">...</p>
      </div>
    </div>
  </div>
  <p class="fragment exo-footer">...</p>
</section>
```

Used by: Traditional vs GitOps, Compliance Superpower.

### Type 4: Pipeline Slide

Uses `.exo-pipeline-step` boxes connected by arrow separators. No `.exo-body` — uses flex layout.

### Type 5: Terminal Walkthrough Slide

Vertical slide stack with `.exo-phase-bar` progress indicators and `.exo-terminal` code blocks. Used by the PR Workflow section.

### Type 6: Code Example Slide

Uses `<pre>` + `<code>` blocks with `.exo-terminal` styling. May include `.exo-subtitle` for context and `.exo-callout` for key takeaway. Used by: Merge Conflicts.

### Type 7: Title / Q&A Slide

Special layout. `<h1>` with `text-exo`. No `.exo-body`. Minimal content.

## Heading Rules

- `<h1>`: Only on Title and Q&A slides. `class="text-exo text-[2.5em]"` (Q&A) or `text-[1.8em]` (title).
- `<h2>`: Every standard slide. Always `class="text-exo"`. No additional size classes unless the slide is a special layout (pipeline uses `text-[1.3em]`).
- `<h3>`: Only inside comparison cards or PR workflow phases. `class="text-exo"` for phases, colored for comparison column headers.
- CSS handles `text-transform: uppercase`, `letter-spacing`, `font-weight`. Do NOT add these inline.
- `text-shadow: none` is set globally. Do NOT add text-shadow anywhere.

## Prohibited Patterns

1. **`!important` prefix (`!text-exo`)** — specificity is handled in CSS. Never use `!` prefix in HTML.
2. **Inline `style` on non-SVG, non-code elements** — use component classes or Tailwind utilities.
3. **Arbitrary font sizes (`text-[0.78em]`, `text-[0.92em]`)** outside of component class definitions — if you need a new size, define a component class.
4. **Unattributed quotes** — every quote must have `&mdash; Author Name` attribution.
5. **Color on footers** — footers are always `#555555` via `.exo-footer`. Never override with `text-exo`, `text-exo-green`, etc.
6. **Glow effects** — no `text-shadow`, no `box-shadow` for glow, no SVG `<filter>` glow.
7. **Animated text** — no `background-clip: text` animations, no rainbow effects.
8. **Marketing slogans** — no unsubstantiated claims ("for free", "not a prayer", etc.).
