/**
 * Web Components for the slide design system.
 *
 * These custom elements enforce the design system defined in slides.css.
 * They render into the light DOM (no Shadow DOM) so reveal.js can see
 * fragment classes and Tailwind can apply utility classes.
 *
 * Usage:
 *   <exo-bullet n="01" term="Key term">description text</exo-bullet>
 *   <exo-footer cite="Linus Torvalds">Talk is cheap. Show me the code.</exo-footer>
 */

// ---------------------------------------------------------------------------
// <exo-bullet n="01" term="Optional bold term">Description text</exo-bullet>
//
// Renders as a <p> with the standard NN // Term — description pattern.
// Automatically adds `fragment` and `exo-bullet` classes.
// ---------------------------------------------------------------------------
class ExoBullet extends HTMLElement {
  connectedCallback() {
    // Only process once - prevent double-rendering if reconnected
    if (this.hasAttribute('data-exo-processed')) return;
    this.setAttribute('data-exo-processed', '');

    const n = this.getAttribute('n') || '01';
    const term = this.getAttribute('term');
    const desc = this.innerHTML;

    this.classList.add('fragment', 'exo-bullet');

    let html = `<span class="text-exo font-bold">${n}</span> <span class="text-exo-dim">//</span> `;
    if (term) {
      const termColor = this.getAttribute('term-color') || 'text-exo';
      html += `<strong class="${termColor}">${term}</strong> &mdash; `;
    }
    html += desc;

    this.innerHTML = html;
  }
}

// ---------------------------------------------------------------------------
// <exo-footer cite="Author Name">Quote or statement text.</exo-footer>
//
// Renders the footer with border-top separator.
// If `cite` is provided, wraps content in quotes and appends attribution.
// Automatically adds `fragment` and `exo-footer` classes.
// ---------------------------------------------------------------------------
class ExoFooter extends HTMLElement {
  connectedCallback() {
    // Only process once - prevent double-rendering if reconnected
    if (this.hasAttribute('data-exo-processed')) return;
    this.setAttribute('data-exo-processed', '');

    const cite = this.getAttribute('cite');
    const text = this.innerHTML.trim();

    this.classList.add('fragment', 'exo-footer');

    if (cite) {
      this.innerHTML = `&ldquo;${text}&rdquo; &mdash; ${cite}`;
    }
    // If no cite, content stays as-is (factual statement)
  }
}

// ---------------------------------------------------------------------------
// <exo-terminal label="01 // Step description">
//   <pre>...</pre> or <code>...</code>
// </exo-terminal>
//
// Wraps content in the terminal card pattern.
// Automatically adds `fragment`, `exo-terminal`, and layout classes.
// ---------------------------------------------------------------------------
class ExoTerminal extends HTMLElement {
  connectedCallback() {
    // Only process once - prevent double-rendering if reconnected
    if (this.hasAttribute('data-exo-processed')) return;
    this.setAttribute('data-exo-processed', '');

    const label = this.getAttribute('label');
    const content = this.innerHTML;

    this.classList.add('fragment', 'exo-terminal', 'mx-auto', 'my-2', 'max-w-[85%]');

    let html = '';
    if (label) {
      html += `<div class="exo-terminal-label">${label}</div>`;
    }
    html += content;

    this.innerHTML = html;
  }
}

// ---------------------------------------------------------------------------
// <exo-phase-bar active="SETUP" done="DEVELOP" pending="VALIDATE,REVIEW,DEPLOY"></exo-phase-bar>
//
// Renders the phase indicator bar from declarative attributes.
// Phases in `done` get checkmark prefix, `active` gets play prefix.
// ---------------------------------------------------------------------------
class ExoPhaseBar extends HTMLElement {
  connectedCallback() {
    // Only process once - prevent double-rendering if reconnected
    if (this.hasAttribute('data-exo-processed')) return;
    this.setAttribute('data-exo-processed', '');

    const active = this.getAttribute('active') || '';
    const done = (this.getAttribute('done') || '').split(',').map(s => s.trim()).filter(Boolean);
    const pending = (this.getAttribute('pending') || '').split(',').map(s => s.trim()).filter(Boolean);

    this.classList.add('exo-phase-bar');

    // Copy any extra classes (like mt-6)
    const phases = [];

    for (const name of done) {
      phases.push(`<span class="exo-phase exo-phase-done">&#10003; ${name}</span>`);
    }
    if (active) {
      phases.push(`<span class="exo-phase exo-phase-active">&#9654; ${active}</span>`);
    }
    for (const name of pending) {
      phases.push(`<span class="exo-phase exo-phase-pending">${name}</span>`);
    }

    // Join with arrow separators
    this.innerHTML = phases.join('<span class="text-exo-medium text-[0.55em] py-1">&rarr;</span>');
  }
}

// ---------------------------------------------------------------------------
// <exo-code>content</exo-code>                     — inline code
// <exo-code block>content</exo-code>               — block code (inside terminal)
// <exo-code block standalone>content</exo-code>     — standalone block code
//
// Standardizes all code blocks with consistent font, color, and sizing.
// Preserves inner HTML for syntax-highlighted spans.
// ---------------------------------------------------------------------------
class ExoCode extends HTMLElement {
  connectedCallback() {
    // Only process once - prevent double-rendering if reconnected
    if (this.hasAttribute('data-exo-processed')) return;
    this.setAttribute('data-exo-processed', '');

    const isBlock = this.hasAttribute('block');
    const isStandalone = this.hasAttribute('standalone');
    const content = this.innerHTML;

    if (isBlock) {
      if (isStandalone) {
        this.classList.add('exo-code-standalone');
      }
      this.innerHTML = `<pre class="exo-code-pre"><code class="exo-code" data-noescape>${content}</code></pre>`;
    } else {
      this.innerHTML = `<code class="exo-code">${content}</code>`;
    }
  }
}

// ---------------------------------------------------------------------------
// Register all components
// ---------------------------------------------------------------------------
customElements.define('exo-bullet', ExoBullet);
customElements.define('exo-footer', ExoFooter);
customElements.define('exo-terminal', ExoTerminal);
customElements.define('exo-phase-bar', ExoPhaseBar);
customElements.define('exo-code', ExoCode);
