---
title: A formatting reference
summary: Every kind of element a post can contain, in one place. Useful for checking a design and for remembering the image syntax.
image: /photos/still-water.jpg
tags: [meta]
---

This post shows everything the site knows how to render. The Markdown is in `_posts/2026-12-14-formatting-reference.md`, and it's worth reading alongside the page.

## Images

An image's layout is set by a short hint added to the end of its path. It's still ordinary Markdown, and any Markdown preview will still show the image. The optional text in quotes becomes the caption.

```markdown
![Alt text](/photos/stones.jpg#right "A caption")
```

![Still water and a pale sky](/photos/still-water.jpg#center "#center (the default): the width of the text column.")

![Smooth stones on sand](/photos/stones.jpg#left "#left: floats left, text wraps around it.")

The available hints are `#left`, `#right`, `#center`, `#wide`, and `#full`. A floated image lets the paragraph flow alongside it, the way this one does. On a phone, floats turn back into ordinary full-width images, because a narrow wrapped column of text is hard to read. This paragraph runs a bit longer so the effect is visible: the text keeps wrapping beside the image until it clears the bottom edge, and then it goes back to the full width of the column.

![Mended bowl](/photos/mended-bowl.jpg#right "#right: the mirror image.")

Right-floated images work the same way. They suit portrait or square photos, and anything that illustrates a nearby point without needing the full width. Keep floats a bit smaller than you might expect. The reader is following the text, and the image is there to support it.

![A path through grass](/photos/path.jpg#wide "#wide: breaks out of the text column.")

![Fog over a field](/photos/fog-field.jpg#full "#full: edge to edge.")

Images on consecutive lines, with no blank line between them, form a gallery row:

![Reading room](/photos/reading-room.jpg)
![Stones](/photos/stones.jpg)
![Window light](/photos/window-light.jpg)

## Text

Paragraphs are plain text. *Emphasis*, **strong**, and [links](https://koopacetic.github.io/explode_explain/) work as usual, as does `inline code`. Footnotes are supported too.[^1]

> Blockquotes are for other people's words, or for one line worth slowing down on.

### Lists

- Unordered lists
- with a few items
  - and nesting

1. Ordered lists
2. count themselves

### A table

| Hint      | Effect                         |
|-----------|--------------------------------|
| `#left`   | Float left, text wraps         |
| `#right`  | Float right, text wraps        |
| `#center` | Column width (default)         |
| `#wide`   | Wider than the column          |
| `#full`   | Full width                     |

### Code

```js
// Code blocks keep their spacing.
const hint = src.split("#")[1] || "center";
```

---

A horizontal rule, written `---`, marks a pause between sections.

## Front matter

Each post starts with a short block of settings:

```yaml
---
title: A small theory of fog
summary: One or two sentences for the list page.   # optional
image: /photos/fog-field.jpg                        # optional: thumbnail and cover
tags: [weather, seeing]                             # optional
link: https://example.com/                          # optional: a link post
---
```

The filename sets the date and the address: `2026-05-21-a-small-theory-of-fog.md` is published at `/2026/a-small-theory-of-fog/`.

[^1]: Like this one. Some designs set footnotes as marginal notes; others keep them at the end.
