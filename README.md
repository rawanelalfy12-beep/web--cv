# Rawan Osama Elalfy: Academic Portfolio
Academic cybersecurity CV. Web Engineering & Development 2 | Egyptian Russian University (ERU) | Cyber Security (Artificial Intelligence) | Student ID 235355

A static, single-page CV in HTML5, CSS3 and vanilla JavaScript. No libraries, web fonts, images or network requests, so it works fully offline.

## Structure
```
rawan-cv/
  index.html     content and semantic structure
  css/style.css  design system (tokens, layout, responsive rules)
  js/main.js     menu, syntax highlighter, code tabs, copy buttons, scroll-spy
  README.md
```

## Run locally
Open `index.html` in any browser. Optional: `python -m http.server`, then visit http://localhost:8000.

## Design system: cybersecurity identity
- Palette: near-black navy `#040810`, panels `#09131f`, neon green `#35f58c` (status, labels, primary action), electric cyan `#22d3ee` (structure, code keywords). Glow is used sparingly.
- Type: system sans for headings and text, system monospace for labels, terminals and code. Hero name is set in uppercase.
- Details: shield logo (header, footer, favicon), network-node graphic in the hero, security grid background, circuit-style tick separators with a status node, terminal windows, `[ok]` status lines, a scanning line across the hero terminal, a faint binary texture, and line icons for each section. Motion is limited to one terminal reveal, a slow scan, and a gentle node pulse; all of it stops with `prefers-reduced-motion`.
- Section labels follow the pattern `01 / PROFILE`, `02 / ACADEMIC RECORD`, up to `11 / CONTACT & SOCIAL LINKS`. They sit above the real headings and never replace content.
- Breakpoints: 1100px (menu becomes a full-screen sheet), 900px (single column, code files become a swipeable tab strip), 640px (iPhone refinements, full-width buttons, 44px tap targets).
- Accessibility: skip link, visible focus rings, keyboard-operable code tabs (arrow keys, Home, End).

## Code showcase
Six examples (PHP class, PHP form, PHP reference, HTML form, CSS, JavaScript). The Copy button copies the exact original source, without line numbers.

## Publish on GitHub Pages
1. Create a public repository (for example `web-cv`).
2. Upload everything inside `rawan-cv/` with `index.html` at the repository root.
3. Settings > Pages > Deploy from a branch > `main` / root > Save.
4. The site goes live at `https://<username>.github.io/web-cv/`.

## Publish on Vercel
Sign in at vercel.com, choose Add New > Project, import the repository, keep the defaults, and Deploy.

## Requirements checklist
- [x] HTML, CSS and JavaScript only
- [x] Programming languages: HTML, CSS, JavaScript, PHP. UML is listed separately under "Modelling & Design Notation" because it is not a programming language
- [x] Six syntax-highlighted code examples with explanations and copy buttons
- [x] All requested sections, each with distinct content and layout
- [x] Practical activities listed as course activities, not as claims of completed work
- [x] No course codes displayed
- [x] Responsive: desktop, tablet, phone (iPhone-optimised)
- [x] Project links: none are shown because the course materials contain none
- [x] Works offline, no external assets
