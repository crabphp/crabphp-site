# Crab site design system

These are the site-specific rules for the CrabPHP landing page and documentation. The shared application design system lives in [crabphp/design](https://github.com/crabphp/design); its existing showcase is copied unchanged to `/design/` at build time.

The site reads like a plain text file in a terminal: one font, one size, a single column. Structure comes from Markdown-style marks and whitespace, not from type scale or decoration.

## Direction

- One typeface (JetBrains Mono), one size, one line height.
- Light, dark or the reader's system theme (the default). Text at four strengths, amber for links and emphasis. Code blocks are the exception: syntax highlighting uses a small palette based on Pierre Dark, darkened to AA in the light theme.
- Headings are uppercase bold at body size, prefixed with `#`, `##`, `###`.
- No images, icons, gradients, shadows, cards, or rounded corners. Borders are reserved for thin table grids and blockquote rules.
- No frontend framework. Semantic HTML and one stylesheet: `public/assets/crab.css`.
- No JavaScript needed for anything. Without it, the page follows the system theme and the theme switch stays hidden.

## Tokens

Color values come from [crabphp/design](https://github.com/crabphp/design)'s `css/tokens.css`, names unchanged. Each is written `light-dark(light, dark)` and resolves through `color-scheme`. Copy new values from there rather than choosing them here.

```css
--bg: light-dark(#fbfbf9, #111111);
--text: light-dark(rgba(17, 17, 17, .88), rgba(255, 255, 255, .88));  /* body */
--strong: light-dark(#111111, #ffffff);                              /* headings, code, wordmark */
--amber: light-dark(#8f6500, #f5b800);                               /* links, current page, selection, focus */
--muted: light-dark(rgba(17, 17, 17, .7), rgba(255, 255, 255, .62)); /* descriptions */
--faint: light-dark(rgba(17, 17, 17, .6), rgba(255, 255, 255, .5));  /* metadata, heading marks, comments */
--line: light-dark(rgba(17, 17, 17, .14), rgba(255, 255, 255, .14)); /* table grids */
--surface: light-dark(rgba(0, 0, 0, .045), rgba(255, 255, 255, .045)); /* code blocks only */
--size: 13px;
--lh: 21px;
--measure: 680px;
```

`--faint` is the lowest opacity allowed for text, which keeps contrast at or above WCAG AA in both themes. Outside syntax-highlighted code, do not add hues: meaning comes from words and structure.

## Themes

The same convention as the design repo: `data-theme` on `<html>`.

| Attribute | Theme |
| --- | --- |
| none, or `data-theme="auto"` | follows `prefers-color-scheme` (the default) |
| `data-theme="light"` | light |
| `data-theme="dark"` | dark |

`scripts/theme.mjs` supplies the only theme code: an inline head script, two `theme-color` metas (one per system scheme) and the footer switch, `Theme System Light Dark`, as text buttons with `aria-pressed`. The chosen button is amber. The head script applies the saved choice before first paint and keeps `theme-color` in step. The choice is stored in `localStorage` as `crab-theme`, the key the `/design/` showcase uses, so both follow the same setting. `page.mjs` adds the pieces to generated docs; a Vite hook adds them to both landing pages.

## Rhythm

All vertical spacing is a multiple of `--lh`:

- `1 × --lh` after paragraphs, lists, code blocks, and tables.
- `2 × --lh` before `##` and deeper headings.
- `3 × --lh` between landing-page sections and before the pager.

The page has `40px` padding (`24px 16px` on small screens) and a centered max-width container. Text inside the container remains left-aligned.

## Text elements

- Links: amber, underlined on hover. External links end with `↗`, directional links with `→` or `←`, both wrapped in `aria-hidden="true"`.
- Lists use `- ` markers in faint white.
- Inline code is white with no background. Code blocks use `--surface` and the same size as body text.
- Syntax highlighting uses the `@pierre/highlights` HTML API at build time, shared by Markdown docs and landing-page `<pre><code class="language-…">` examples. No highlighter JavaScript or WebAssembly is sent to the browser.
- Code-only palette, based on Pierre Dark (dark values shown; the light theme uses the design repo's darker AA values): pink `#ff678d` keywords and tags, green `#5ecc71` strings, cyan `#68cdf2` numbers and constants, purple `#9d6afb` functions, magenta `#d568ea` types, orange `#ffa359` variables and properties, and cyan `#08c0ef` operators and escapes. Comments use `--faint`; punctuation and ordinary text stay white. The block background remains `--surface`. These colours are CSS variables scoped to `.highlights`.
- Plain text, terminal output, and unsupported languages render safely without syntax colours. Inline code and the mascot are not highlighted.
- Tables use a collapsed 1px grid in `--line`, with half a line of vertical padding and `2ch` horizontal padding in every cell. The landing benchmark table uses only horizontal row separators, with its outer content edges flush to the caption. Headers are faint, numbers are right-aligned with tabular figures. Captions remain outside the grid.
- Blockquotes (notes) have a 1px amber left rule.
- `hr` renders as `~*~`.
- The landing heading may end in a blinking amber cursor `█`; it only blinks when reduced motion is not requested.

## Components

- Header: wordmark `crab.` and a row of text links. It is as wide as the content under it: `--measure` on the landing page and the docs index, the docs columns on a docs page.
- Definition list `.defs`: term column plus description, for principles and commands.
- Benchmark table: framework/version and faint runtime sit on two lines. Below each Hello number, a `1px` track in `--line` spans the Hello cell's full content width and carries a `6px` square. Framework names and Database cells stay free of animation. No brackets or end caps. The square is faint white, or amber for Crab. All tracks have the same length. The fastest Hello result crosses in one second; every other duration is the fastest throughput divided by that row's Hello throughput, with linear back-and-forth motion that reverses at each end. Vite adds this decorative, screen-reader-hidden markup and a compact “Motion follows Hello.” caption note at build time, so regenerated benchmark sections need no animation metadata. There are no pause controls. Reduced-motion preferences leave the squares still and hide the motion note. No browser JavaScript.
- Docs: a `22ch` sticky navigation column and a `--measure` content column. The columns are centered in the page together, not set against its left edge. Group labels are faint text, not headings. The current page has `aria-current="page"`, shows in amber, and is prefixed with `> `.
- On this page: the list of sections each page opens with, as a `details` (`+` / `−`). From `1280px` up it is a third, sticky `24ch` column on the right, always open. The landing page uses the same rail for its `##` sections only (short labels, kept in step with the `h2`s by a test); below `1280px` it is hidden there.
- Below `860px` the navigation becomes a bar stuck to the top, `Docs / Page title`, that opens into a scrolling menu; it and On this page start closed. Both are open in the HTML and closed by a tiny inline script, so everything works without JavaScript.
- Below `560px` text goes to `14px / 22px`, code to `13px`, code blocks run to the screen edges, and every link is at least 28px tall.
- Pager: previous, source, next.
- Footer: one faint line framed by `~*~`, with a `Design` link to `/design/` on the landing page and documentation, then the theme switch on its own line.

Add a component only when the same structure appears in more than one place.

## Accessibility

- Every page has a skip link to `#main` and exactly one `h1`.
- Focus is a `2px` amber outline with a `4px` offset.
- Code and tables scroll horizontally instead of shrinking.
- Motion (smooth scrolling, cursor blink) only runs under `prefers-reduced-motion: no-preference`.

## Content voice

Direct, calm, and specific. Short sentences. Explain why, not only what. No hype. Say what Crab does and what it deliberately does not do. “Crab” is the framework; “CrabPHP” is the wider project.

## Repository

- `index.html` is the API-focused framework homepage; its “Built with CrabPHP” section introduces Bia before the benchmarks. Each `##` section is one plain noun-phrase heading, one opening sentence of what it does, then code and links; related packages share a section as `###`s, and the plugin list is `###` groups of `.defs` with linked terms. No taglines in headings, no cards or columns. `bia/index.html` is Bia's product landing page: conversation example, features, setup, permissions and its connection to Crab. Both are Vite entry points, using the existing single-column layout and stylesheet; their only browser JavaScript is the theme script.
- `public/assets/crab.css` is the site stylesheet; `public/assets/fonts/` holds the fonts and licence. Both are copied as they are and cached forever; pages link the stylesheet as `crab.css?v=<hash of its content>` (written by `page.mjs` for generated pages and by a Vite hook for `index.html`), so a change gets a new URL.
- `scripts/sync-docs.mjs` copies Markdown from the framework repo into `public/content/docs/` (generated).
- `scripts/sync-design.mjs` copies the existing `crabphp/design` showcase and its assets into `public/design/` at build time. Nothing is restyled or re-rendered. The source is `../design` locally; CI checks out the design repo and sets `CRABPHP_DESIGN_PATH`. The copied files are generated and ignored by Git.
- `scripts/page.mjs` provides the documentation's HTML shell, footer, versioned stylesheet URL and Markdown renderer.
- `scripts/render-docs.mjs` renders the guide into `public/docs/` (generated), with GitHub-style heading ids so the Markdown's anchors work. The sitemap includes `/bia/` and `/design/`. It also writes `public/llms.txt` (an index of the Markdown pages for agents) and `public/llms-full.txt` (the whole guide in one file), both generated.
- `scripts/highlight.mjs` supplies the shared highlighter. The Markdown renderer calls it for fenced and indented blocks; a Vite HTML hook highlights language-tagged blocks on both landing pages in development and production.
- Update this document before adding a colour, a size, or a new layout pattern to the site. Shared component changes belong in the design repo instead.
