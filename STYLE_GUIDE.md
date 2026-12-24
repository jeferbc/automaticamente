# Automáticamente style guide

Theme: **Blanco limpio**. White pages, light gray sections, black text and buttons. The blue logo is the only color.

All values live as CSS variables at the top of `src/styles/site.css`. Change them there, and use the variable instead of typing a value again.

## Principles

1. **The logo is the only color.** Do not use blue for text, buttons, links or icons.
2. **One main action per section.** It is the black button.
3. **Separate with space and thin lines.** No shadows, gradients or background images.
4. **Say only what we can prove.** See [Claims](#claims).

## Color

| Token | Value | Use | Contrast on white / gray |
|---|---|---|---|
| `--white` | `#FFFFFF` | Page, cards, text on black | |
| `--gray-50` | `#F4F4F5` | Every second section, chat panel | |
| `--gray-200` | `#E4E4E7` | Decorative lines and card borders | Not for text or inputs |
| `--gray-500` | `#77777C` | Input borders | 4.4 / 4.0 (borders only) |
| `--gray-700` | `#595959` | Secondary text | 7.0 / 6.4 |
| `--ink` | `#111111` | Headings, text, buttons | 18.9 / 17.2 |
| `--ink-hover` | `#333333` | Black button on hover | |

Text needs at least 4.5:1 contrast, so `--gray-700` is the lightest gray allowed for text.

## Typography

Font: **Inter**, loaded with `next/font` in `src/app/layout.js`. Use weights 400, 500, 600 and 700 only.

| Style | Token | Size | Weight |
|---|---|---|---|
| H1 | `--text-h1` | 42–60px | 700 |
| H2 | `--text-h2` | 30–40px | 700 |
| H3 | `--text-lg` | 20px | 600 |
| Intro text (`.lead`) | `--text-md` | 18px | 400 |
| Body | `--text-base` | 16px | 400 |
| Labels, captions, footer | `--text-sm` | 15px (minimum) | 400–600 |

- One H1 per page, and do not skip heading levels.
- Left-align text. Keep paragraphs under about 65 characters per line.
- Never use `text-transform: capitalize`. It turns "n8n" into "N8n" and breaks Spanish capitalization.

## Spacing and shape

- Spacing: `--space-1` to `--space-6` = 8, 16, 24, 32, 48, 64px.
- Section padding: `--section`, 56–88px top and bottom.
- Content width: `--container`, 1136px, with 24px side gutters.
- Corners: `--radius` (8px) for buttons and inputs, `--radius-lg` (14px) for cards.
- Breakpoints: 900px (menu button, stacked columns) and 600px (single column).

## Logo

File: `public/assets/images/logo/automaticamente.png` (transparent background).

- Use it on white or `--gray-50` only.
- Width: 200px in the header, 168px in the footer, never under 140px.
- Leave clear space around it of at least half its height.
- Do not recolor, stretch or add effects to it.
- The brand name is written **Automáticamente**, with the accent. Email addresses and domains have no accent.

## Components

| Component | Class | Rules |
|---|---|---|
| Main button | `.btn` | Black, at least 48px high. Label starts with a verb: "Agendar consulta gratuita" |
| Secondary button | `.btn .btn--secondary` | White with a black border, beside or below a main action |
| Section | `.section`, `.section--gray` | Alternate white and gray |
| Section heading | `.section-head` | H2 plus an optional `.lead` |
| Two columns | `.split` | Stacks below 900px |
| Services | `.services` | Black line above each item, no icons |
| Steps | `.steps` | An ordered list with thin lines |
| Plan | `.plan`, `.plan--featured` | Feature one plan only, with a 2px black border and `.tag` |
| FAQ | `.faq` with `<details>` | Works without JavaScript |
| Form field | `.field` | Always a visible label, never only a placeholder |
| Chat example | `.chat` | Always captioned as an example. No real customer data |
| Legal page | `.legal` | Narrow column of plain HTML |

```jsx
<section className="section section--gray" id="servicios">
  <div className="container">
    <div className="section-head">
      <h2>Soluciones simples para negocios reales</h2>
      <p className="lead">Una frase corta que explica la sección.</p>
    </div>
  </div>
</section>
```

## Voice

- Spanish, using **tú**: clear, direct and friendly. Legal pages use **usted**.
- Sentence case: "Cómo funciona", not "Cómo Funciona".
- Lead with the benefit and explain technical terms.
- Always write **n8n** in lowercase.

### Claims

Publish numbers, certifications and testimonials only with evidence and, for testimonials, the client's permission. Do not use stock or invented people as customers.

## Accessibility checklist

- [ ] Everything works with the keyboard, and the focus outline is visible.
- [ ] Buttons, menu links and inputs are at least 44px high.
- [ ] Images have `alt` text (empty if decorative).
- [ ] No sideways scrolling at 360px wide.
- [ ] Motion respects `prefers-reduced-motion`.

## Where to edit

| What | File |
|---|---|
| Colors, sizes, components | `src/styles/site.css` |
| Services, steps, plans, FAQ, chat, email | `src/database/layouts/automaticamente/database.js` |
| Menu | `src/constant/menu.js` |
| Sections | `src/containers/layouts/sections/automaticamente/` |
