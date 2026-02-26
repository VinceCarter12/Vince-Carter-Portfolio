# Trifold Portfolio — Documentation

**Reference**: [trifold.framer.website](https://trifold.framer.website/)  
**Stack**: HTML + CSS + Vanilla JS  
**Deployment**: Vercel (free tier)

---

## Project Structure

```
Website Port/
├── index.html                  # Homepage
├── vercel.json                 # Vercel deployment config
├── documentation.md            # This file
│
├── projects/                   # Project detail pages
│   ├── lunet.html
│   ├── bloom-co.html
│   ├── maree.html
│   ├── aural.html
│   └── oro-studio.html
│
├── css/
│   ├── style.css               # Global styles + design tokens
│   └── animations.css          # All keyframes + stagger delays
│
└── js/
    └── main.js                 # All interactive behaviors
```

---

## Design Tokens

All CSS custom properties are defined in `:root` inside `css/style.css`.

### Colors

| Token              | Value       | Usage                         |
|--------------------|-------------|-------------------------------|
| `--bg`             | `#0a0a0a`   | Site-wide background          |
| `--bg-secondary`   | `#111111`   | Hover surfaces                |
| `--text`           | `#f0ede8`   | Primary text (off-white)      |
| `--text-muted`     | `#555555`   | Dimmed text (metadata labels) |
| `--text-dim`       | `#888888`   | Wide-spaced body text         |
| `--border`         | `rgba(240, 237, 232, 0.08)` | Subtle lines     |
| `--border-hover`   | `rgba(240, 237, 232, 0.2)`  | Hovered lines    |

### Typography

| Token            | Value                                     |
|------------------|-------------------------------------------|
| `--font-display` | `'Instrument Serif', Georgia, serif`      |
| `--font-body`    | `'Inter', system-ui, sans-serif`          |

### Letter Spacing

| Token         | Value    | Usage                                          |
|---------------|----------|------------------------------------------------|
| `--ls-hero`   | `0.38em` | Hero tagline, project descriptions, quotes     |
| `--ls-wide`   | `0.22em` | Metadata labels, section headings              |
| `--ls-normal` | `0.06em` | Buttons, tags, captions                        |
| `--ls-tight`  | `0.02em` | Logo / display wordmark                        |

### Transitions

| Token        | Value                           |
|--------------|---------------------------------|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-cust`| `cubic-bezier(0.76, 0, 0.24, 1)`|

---

## Key Components

### Custom Cursor (`.cursor` / `.cursor-follower`)
- Two-layer cursor: a small 10px dot that moves instantly, plus a 4px ring that follows with lerp (0.12 factor)
- Grows to 48px circle with a faint border on hover over interactive elements
- Hidden on touch/mobile devices automatically via `pointer: fine` media query

### Marquee Button (`.btn-marquee`)
- Contains two copies of the text inside `.btn-marquee__inner`
- On hover, `.btn-marquee__inner` translates left by 50% + gap, revealing the second copy
- Creates the "infinite text loop" illusion
- CSS handles the transform; JS ensures the second span exists if missing

### Project Hover Preview (`.preview-img`)
- Each project row has a matching `.preview-img[data-project="id"]` in `.preview-images`
- On `mouseenter`, the image becomes `.active` (opacity + scale reveal)
- JS tracks `mousemove` and uses lerped `requestAnimationFrame` to smoothly follow the cursor
- Positioned with `left`/`top` set to cursor coordinates, `translate(-50%, -60%)` offsets it upward
- Disabled on touch devices and mobile screens

### Scroll Reveal (`.reveal`, `.project-item`, `.gallery-item`)
- `IntersectionObserver` with `threshold: 0.08` and `rootMargin: '0px 0px -60px 0px'`
- When an element enters the viewport, `.visible` class is added
- Elements start at `opacity: 0; transform: translateY(28px)` and transition to `opacity: 1; translateY(0)`
- Stagger delays are set in `animations.css` using `nth-child` selectors (no JS needed)

### Page Transitions
- A full-screen `div.page-transition` with `background: var(--bg)` overlays the entire page
- On load: overlay starts `scaleY(1)` and collapses from top to bottom (curtain-up reveal)
- On internal link click: overlay expands from bottom to top (curtain-down exit), then navigates
- Duration: 0.45–0.6s with `cubic-bezier(0.76, 0, 0.24, 1)` for snappy but smooth feel

### Parallax
- Display heading moves at `scrollY * 0.12` speed (slower than page)
- Cover image moves at `scrollY * 0.18` with `scale(1.06)` to prevent white edges

---

## Gradient Placeholders

Since the original site uses stock/AI-generated photography, all images are replaced with CSS gradients that match each project's color palette.

| Project       | Class                     | Palette Description          |
|---------------|---------------------------|------------------------------|
| Lunet         | `.gradient-lunet`         | Warm gold → amber → dark brown|
| Bloom & Co.   | `.gradient-bloom`         | Orange → terracotta → peach  |
| Marée         | `.gradient-maree`         | Magenta → deep pink → blush  |
| Aural         | `.gradient-aural`         | Charcoal → slate → light grey|
| Oro Studio    | `.gradient-oro`           | Crimson → deep red → rust    |

Each project also has a `-sq` variant (`.gradient-lunet-sq` etc.) used for square gallery images for tonal variation.

**To replace with real images**, swap the `<div class="gradient-placeholder gradient-[name]">` element with:
```html
<img src="../assets/images/your-image.jpg" alt="Your description" loading="lazy" />
```
Then remove `aspect-ratio` from `.gallery-img--square` etc. as needed, or keep it to enforce crop.

---

## How to Add a New Project

1. **Create the HTML file** in `/projects/your-project.html` — copy `lunet.html` as a template
2. **Update all content**: title, description, duration, year, gallery captions, testimonial
3. **Create a gradient class** in `css/style.css` under "Gradient Placeholders" section
4. **Add a preview image** in `index.html` inside `.preview-images`:
   ```html
   <div class="preview-img" data-project="your-project">
     <div class="gradient-placeholder gradient-yourproject"></div>
   </div>
   ```
5. **Add a list item** in `index.html` inside `.projects-list`:
   ```html
   <li class="project-item">
     <a href="projects/your-project.html" class="project-link" data-project="your-project" aria-label="Project Name — Tags">
       <span class="project-link__name">Project Name</span>
       <span class="project-link__right">
         <span class="project-link__tags">
           <span class="tag">Tag</span>
         </span>
         <span class="project-link__arrow" aria-hidden="true">
           <svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
         </span>
       </span>
     </a>
   </li>
   ```
6. **Update "More Projects"** on other project pages to include your new project

---

## How to Customize

### Change Your Name / Brand
- Search & replace `Trifold` with your name/brand name in all `.html` files
- Update the `<title>` tags and `<meta name="description">` tags
- Update `© Trifold 2026` in every `<footer>` to your own copyright

### Change the Tagline
In `index.html`, find `.hero__tagline` and replace the spaced-out text with your own descriptor. Keep the wide-spacing format: `W O R D &nbsp; B Y &nbsp; W O R D`

### Change Colors
Edit the `:root` variables in `css/style.css`. The entire site responds to these tokens.

### Change Fonts
Replace the Google Fonts import URL in every `<head>` and update `--font-display` and `--font-body` in `css/style.css`.

### Add Real Images
Replace `<div class="gradient-placeholder gradient-[name]"></div>` with `<img>` tags. Use `object-fit: cover` on the parent container to maintain consistent sizing.

### Update Social Links
In every `<footer>` across all 6 HTML files, update the `href` values of the four `.footer__icon` links: X/Twitter, Instagram, Cal.com, Email.

---

## Deployment to Vercel

### Option A: Drag & Drop
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"** → **"Upload folder"**
3. Drag the entire `Website Port` folder
4. Click **Deploy** — done in ~30 seconds

### Option B: GitHub + Auto-Deploy
1. Push your folder to a GitHub repository
2. Connect the repo to Vercel
3. Every push to `main` auto-deploys

### URL Structure (after deploy)
Vercel's `vercel.json` config maps clean URLs:

| URL                     | Serves                           |
|-------------------------|----------------------------------|
| `/`                     | `index.html`                     |
| `/lunet`                | `projects/lunet.html`            |
| `/bloom-co`             | `projects/bloom-co.html`         |
| `/maree`                | `projects/maree.html`            |
| `/aural`                | `projects/aural.html`            |
| `/oro-studio`           | `projects/oro-studio.html`       |

---

## Browser Support

| Browser      | Version | Notes                                      |
|--------------|---------|--------------------------------------------|
| Chrome       | 90+     | Full support including `:has()` selector   |
| Safari       | 15.4+   | Full support                               |
| Firefox      | 121+    | `:has()` supported since v121              |
| Edge         | 90+     | Full support                               |

For older Firefox/browsers, the JS fallback for "dim others on hover" takes over via `.has-hover` / `.is-hovered` classes. All other features degrade gracefully.

---

## Performance Notes

- **Zero JS frameworks** — pure vanilla JS, ~5KB unminified
- **No build step** — open `index.html` directly in any browser
- **Google Fonts preconnect** — `preconnect` hints for zero render-blocking
- **Lazy loading** — `loading="lazy"` can be added to any `<img>` elements you add
- **Reduced motion** — full `prefers-reduced-motion` support in `animations.css`
- **Scroll events passive** — all scroll listeners use `{ passive: true }`

---

## File Sizes (Approximate)

| File              | Size     |
|-------------------|----------|
| `css/style.css`   | ~12 KB   |
| `css/animations.css` | ~4 KB |
| `js/main.js`      | ~6 KB    |
| Each HTML page    | ~6–9 KB  |
| **Total**         | **~65 KB** (before any images) |
