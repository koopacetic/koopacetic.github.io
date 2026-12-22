# Style guide

The visual rules for this site and the reasons behind them. They were settled
over four rounds of side-by-side design comparison (Dec 2026). The live site,
`assets/css/themes/shore.css`, is the reference implementation. When this
document and the site disagree, update this document.

## 1. Principles

- **Text first.** The page exists for comfortable reading without distraction.
  Everything else stays quiet and recedes.
- **More interesting than a flat color, never kitschy.** Backgrounds get texture
  and soft light (grain, a blurred photograph, slow light through a window), not
  a single color or a plain gradient.
- **Peaceful, contemplative, unobtrusive.** Muted earth tones, slow or no motion,
  generous space.
- **Content is only Markdown and photos.** Posts live in `_posts/`, images in
  `photos/`. No HTML or `<div>`s in posts. Layout hints are standard Markdown
  (see §6). The surrounding frame (layouts, CSS, JS) can be swapped without
  touching content.
- **Works on GitHub Pages as-is.** No build step, no Actions, only allowlisted
  plugins (see §9).

## 2. Rejected, and why

Don't reintroduce these without being asked.

| Rejected | Reason given |
|---|---|
| Notebook or ruled-paper backgrounds | Kitschy affectation |
| Clouds, mountaintops, "inspirational" imagery | Self-aggrandizing slop |
| Bright off-white or bright paper backgrounds | Too bright; glare. Keep the page mid-tone (sand) |
| Contour or line patterns behind body text | Text sliding over lines is uncomfortable to read |
| Dusky reds, ochres and plums ("Color Field") | Read as a "dusky Moroccan mug" |
| Fixed full-height dark sidebar | Felt claustrophobic, with an unchanging pane and background |
| Background that changes with the hovered item | Distracting. Backgrounds stay still |
| Three-panel layouts (date rail, text, margin notes) | Too crowded; images collided with the side panels |
| "N min read" | Not valuable |
| Mixed-size bento card grid on the home page | Didn't feel right (the single text-panel post page did) |
| Half-screen image panel (split screen) | Too much space for the image, and only a cropped slice of it showed |
| Images wider than the text block | They must stay inside the text panel |
| Individual link-outs listed in the nav | The nav shows sections; items go in hover menus (§5) |

## 3. What was liked, and kept

- The **sand, fog and still-water** palette: muted blue and tan earth tones.
- A **header image with a solid text panel resting over it**, where text and
  images stay inside that panel.
- The **timeline index**: day number over month on the left, a dot on a thin
  vertical spine, then title, summary and an optional thumbnail on the right.
- The **latest post as a larger callout** at the head of the timeline. On wide
  screens it breaks out past both sides of the panel.
- A **dark mode** in the Nocturne palette: deep slate over a still,
  blurred wash of the banner photo.
- A mix of posts with and without thumbnails. Both must look intentional.
- Curveball layout ideas are welcome while exploring (left/right panes and the
  like), as long as text comfort comes first.

## 4. Tokens

All colors are CSS custom properties in `themes/shore.css`. Change tokens, not
individual rules.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#e6e0d5` sand | `#0c0f12` + blurred banner wash |
| `--panel` | `#f8f5ef` | `rgb(17 21 26 / 0.9)` + backdrop blur |
| `--ink` | `#312d27` | `#d9d5cd` |
| `--muted` | `#6f675b` | `#9aa0a5` |
| `--faint` | `#a1978a` | `#656d75` |
| `--accent` | `#96593a` rust | `#93b7b3` sea-glass |
| `--spine-c` | `#cbbfac` | `#323b44` |
| `--callout-bg` | `#f0ebe2` | `rgb(255 255 255 / 0.035)` |

- **Type:** Fraunces (display, light weights 300/500) and Lora (body and UI).
  Body text is 1.1rem with a line height of 1.72.
- **Measure:** posts use a 36rem column and the home page a 44rem one. The
  panel adds `--pad` (up to 3.75rem) of padding on each side.
- **Radius:** 10px for panels and banners, smaller for thumbnails.
- **Texture:** `assets/bg/grain.svg` at about 22% opacity (multiply) in light
  mode. In light mode, two to three heavily blurred skewed "window light" shapes
  drift over about 100s. Respect `prefers-reduced-motion`.
- **Dark mode:** follows `prefers-color-scheme`. The toggle sets
  `html[data-theme]` and remembers it in `localStorage`. The dark wash is
  `banner` blurred 60px at brightness 0.42, and it is fixed: it never changes on
  hover or between pages.

## 5. Components

- **Masthead:** title (Fraunces 300), italic tagline, section pills, and the
  sun/moon toggle.
- **Section nav:** shows "Writing" plus each section in `_data/sections.yml`,
  and never individual items.
  - Hovering opens a menu with the 5 latest items and "… all <section>", which
    links to a full list page.
  - Menus wait 0.12s to open and about 0.4s to close, so a diagonal move toward
    a lower item doesn't drop the menu or switch to a neighbouring one.
  - Each menu has an invisible margin around it (`.nav-flyout::after`) that
    extends upward only as far as its link. It must never cover the rest of the
    nav row; that bug once blocked the toggle.
  - On touch screens (`hover: none`) the menus are hidden and the link goes to
    the full page.
- **Home page:** a banner (3:1 or 5:2) with the text panel overlapping its
  bottom by about 7rem. The panel holds the intro line, the timeline, then a
  plain list of links to each section (title and one-line description, no
  thumbnails). Item cards (a 16:10 thumbnail and text) appear only on each
  section's own page.
- **Timeline item:** date column 4.25rem, spine column 2.25rem, text, and a
  5.5rem square thumbnail. With no thumbnail, the text spans the full width.
  The year appears as a pill on the spine where the year changes.
- **Callout:** the latest post with an image. It's a tinted card with a "Latest"
  label, a 4:3 image on the left and a large light title on the right. On
  screens 64rem and wider it extends about 4.5rem past both sides of the panel.
  On phones the image stacks above the text.
- **Post page:** "← Home" at the top, then the cover image (2:1) with the text
  panel overlapping it. Inside the panel are the date, title, summary, tags,
  body and earlier/later links. Everything, images included, stays inside the
  panel.

## 6. Writing and images (content rules)

- Front matter: `title`, plus optional `summary`, `image`, `tags`, and `link`
  (a link post goes straight out from the list).
- Image hints go after the path: `![alt](/photos/x.jpg#right "caption")`.
  - `#left` and `#right` float beside the text and stack on phones.
  - `#center` (the default) and `#wide` are the column width.
  - `#full` reaches the panel edges.
- Images on consecutive lines form a gallery row.
- Use absolute paths (`/photos/...`). They work on the site and in the VS Code
  preview.
- Photos are served at full size, because GitHub Pages can't resize them. Keep
  them around 1800px wide and JPEG quality about 82.

## 7. Adding a section or link-out

Add items to `_data/sections.yml`, newest first. For a new section, add a block
there and copy `toys.html` with a new `section:` and `permalink:`. Thumbnails go
in `photos/<section>/`.

## 8. Exploring new looks

To explore new looks, put each candidate in its own file at
`assets/css/themes/<name>.css` against the same markup, then switch
`look:` in `_config.yml`. Comparing designs side by side worked well: show 4–5
variants per round, keep earlier rounds viewable, and collect feedback before
converging. All four exploration rounds (V1–V4) are archived outside the repo;
ask before assuming they're available.

## 9. GitHub Pages constraints and verification

- **Plugins:** only allowlisted ones (`jekyll-feed`, `jekyll-seo-tag`,
  `jekyll-sitemap`). No custom Ruby plugins.
- **Reserved key:** `theme:` in `_config.yml` is reserved for gem themes. Using
  it for anything else breaks the build, which is why the look is set with
  `look:`.
- **Build with the real gem:** check builds with the `github-pages` gem (see the
  README's Podman command); local Ruby isn't installed.
- **Visual checks:** headless Firefox
  `--screenshot --window-size W,H "url"`, at both 1440px and 390px widths.
  - Headless Firefox reports `hover: none`, so hover menus won't appear unless
    forced in a throwaway copy of the CSS.
  - For dark mode, use a profile whose `user.js` sets
    `ui.systemUsesDarkTheme = 1`.
