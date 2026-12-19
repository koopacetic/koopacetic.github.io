# koopacetic.github.io

A Jekyll blog, built and served by GitHub Pages directly from this repository.
GitHub builds it on every push, with no Actions workflow and no custom plugins.

Design decisions and the reasons behind them are in [STYLE.md](STYLE.md).

## Adding content

Only two folders hold content:

| Folder     | What goes in it |
|------------|-----------------|
| `_posts/`  | One Markdown file per post, named `YYYY-MM-DD-slug.md` |
| `photos/`  | Images used by posts (and `photos/toys/` for AI Toys thumbnails) |

A post:

```markdown
---
title: A small theory of fog
summary: One or two sentences shown in the list.     # optional
image: /photos/fog-field.jpg                          # optional: thumbnail + header image
tags: [weather]                                       # optional
link: https://koopacetic.github.io/lineage/           # optional: makes it a link post
---

Text in Markdown.

![Alt text](/photos/stones.jpg#right "Optional caption")
```

Posts without `image` are fine. They show in the list without a thumbnail, and
the post opens without a header image.

### Image layout hints

Add a hint to the end of the image path. It's still plain Markdown, so the image
still shows in any preview.

| Hint      | Result |
|-----------|--------|
| `#center` | Text-column width (the default, no hint needed) |
| `#left`   | Floats left, text wraps around it |
| `#right`  | Floats right, text wraps around it |
| `#wide`   | Text-column width, never floated |
| `#full`   | Edge to edge of the text panel |

Images never extend beyond the text panel. Put several images on consecutive
lines, with no blank line between them, and they become a gallery row. The quoted
title becomes the caption. `_posts/2026-12-14-formatting-reference.md` demonstrates
everything.

## Navigation and link-outs

The nav shows sections, not individual links: **Writing** (from `_posts/`) and each
entry in `_data/sections.yml` (currently **AI Toys**). Hovering a section shows its
five latest items and an "… all" link to its full list page (`writing.html`,
`toys.html`). On touch screens, tapping goes straight to that page.

To add a link-out, add an item (title, url, description, image) at the top of
its section in `_data/sections.yml`.

## The frame (swappable)

| Path | Role |
|------|------|
| `_config.yml` | Site title, tagline, description, front-page `banner`, `look` and its `fonts` |
| `_data/sections.yml` | Link-out sections beside Writing |
| `_layouts/`, `_includes/` | HTML templates |
| `assets/css/base.css` | Shared structure, prose, image-hint mechanics, hover menus |
| `assets/css/themes/shore.css` | The look: palettes (light + dark), panel, timeline, callout |
| `assets/js/site.js` | Turns hinted images into figures/captions/galleries; light/dark toggle |
| `assets/bg/grain.svg` | Background texture |

Dark mode follows the system setting. The sun/moon button overrides it per
browser. The dark background is a still, blurred wash of `banner`, so changing
the banner changes the dark palette too.

## Preview locally

With Ruby installed:

```sh
bundle install
bundle exec jekyll serve      # http://localhost:4000
```

Or with no local Ruby, using Podman or Docker:

```sh
podman run --rm -it -p 4000:4000 -v "$PWD":/site:Z -w /site docker.io/library/ruby:3.3 \
  sh -c 'bundle install && bundle exec jekyll serve --host 0.0.0.0'
```
