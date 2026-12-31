# Customizing

Everything here goes in `resume.js`. Any line you don't need can be deleted.

- [Settings](#settings)
- [Top of the page](#top-of-the-page)
- [Sections](#sections)
- [Visuals](#visuals)
- [Your own theme](#your-own-theme)
- [Sizes and spacing](#sizes-and-spacing)

## Settings

| Setting | What it does | If you leave it out |
| --- | --- | --- |
| `theme` | `"vermillion"`, `"cobalt"`, `"forest"`, `"plum"`, `"marigold"` or `"graphite"` | vermillion |
| `colors` | Changes single colours of the theme. See below | the theme's colours |
| `headingFont` | A font name from [Google Fonts](https://fonts.google.com) | Stoke |
| `bodyFont` | A font name from Google Fonts | Habibi |
| `pdfButton` | The button's text. `""` hides the button | Download PDF |
| `pdfFile` | A PDF for the button to download, such as `"resume.pdf"` | opens the print window |
| `paperSize` | `"letter"` or `"A4"` | letter |
| `visualsInPdf` | `false` leaves pictures out of the PDF | `true` |
| `language` | The language of your text, such as `"fr"`. Used by screen readers and browser translation | en |
| `documentName` | Goes after your name in the browser tab and PDF file name, for example `"CV"` | Resume |

**Colours.** There are four, written as hex codes:

```js
colors: {
  accent: "#0B6E99",   // header, dates and results
  paper: "#F4F1EA",    // main background
  tint: "#DFE5E6",     // second background
  dark: "#15202B",     // last section and dark panels
},
```

Set one or all four. Text and line colours are worked out from them and adjusted to stay readable. For a dark page, use dark colours for `paper` and `tint` too.

**Fonts.** The two standard fonts are included in the template. Any other font is loaded from Google when someone opens your page.

## Top of the page

| Line | Notes |
| --- | --- |
| `name` | Required. Put letters after your name behind a comma, "Ana Silva, RN", to keep them out of the initials |
| `photo` | A file such as `"images/me.jpg"`. A square picture works best. Empty shows your initials, and `false` shows nothing |
| `photoAlt` | Describes the photo for screen readers. Your name is used if you leave it out |
| `intro` | One to three sentences |
| `status` | For example "Open to full-time roles" |
| `email`, `phone` | Become links |
| `links` | A list of `{ label: "GitHub", url: "https://..." }` |

Initials are left out of the PDF, so hiring software doesn't read them as part of your name. A photo stays in.

## Sections

Sections appear in the order you write them. Add, remove or reorder them freely.

```js
{
  title: "Volunteering",
  background: "tint",   // paper, tint or dark
  entries: [ ... ],     // for jobs and projects
}
```

Use `entries` for things with dates and descriptions. Use `cards` for short facts, shown side by side:

```js
{
  title: "Education and skills",
  background: "dark",
  cards: [
    { title: "BA History, Leeds", text: "2021" },
    { title: "Languages", text: "English, Welsh" },
  ],
}
```

### Entries

| Line | What it is |
| --- | --- |
| `title` | Company or project |
| `url` | Makes the title a link |
| `subtitle` | Your role |
| `date`, `place` | Shown on the left |
| `text` | A short description |
| `points` | A bulleted list: `["First", "Second"]` |
| `result` | One line that stands out. Without a visual, it moves to the right-hand column |
| `current` | `true` for something you do now. Gives it a thick line and a coloured date |
| `visual` | A picture or chart. See below |

In `intro`, `text`, `points` and `result`, `**two stars**` make **bold** and `[words](https://example.com)` make a link.

## Visuals

Each entry can have one. Two or three on a page is usually plenty.

All of them except `image` take a `panel` colour, `"accent"`, `"dark"` or `"light"`, and all of them except `bars` take `alt`, a description for screen readers.

### A picture

```js
visual: {
  type: "image",
  src: "images/garden.jpg",
  alt: "The finished community garden",
  position: "50% 60%",   // which part to keep when cropped: across, then down
  height: 230,           // on screen, in pixels
},
```

About 900 pixels wide is enough. Large photos make the page slow.

### Bars

For comparing amounts, such as before and after.

```js
visual: {
  type: "bars",
  panel: "dark",
  items: [
    { label: "Before", value: "9 days", percent: 100 },
    { label: "After", value: "2 days", percent: 22, highlight: true },
  ],
  caption: "Time to answer a request",
},
```

`percent` is how full the bar is, from 0 to 100. For real amounts, make the largest one 100: here, 9 days is 100 and 2 days is 22. `value` is the text shown above it. `note` adds quieter text after the label. `fillFrom: "right"` fills from the other end.

### Connected parts

For things you joined together: systems, teams, places. Works best with 3 to 6 short names.

```js
visual: {
  type: "nodes",
  panel: "dark",
  line: "One shared calendar",
  items: ["Sales", "Support", "Design", "Finance"],
},
```

### Curves

For showing that something became more consistent. A tall, narrow curve varies little. A low, wide one varies a lot. Works best with two.

```js
visual: {
  type: "curves",
  panel: "light",
  axis: [0, 20, 40, 60],
  items: [
    { label: "Old process", average: 35, spread: 10 },
    { label: "New process", average: 25, spread: 3, highlight: true },
  ],
},
```

`spread` is the standard deviation.

### Your own drawing

Export it as SVG from Figma, Illustrator or Inkscape. Open the file in a text editor, copy the code, and add it to `js/illustrations.js`:

```js
"my-drawing": `<svg viewBox="0 0 800 420"> ... </svg>`,
```

Then use its name:

```js
visual: { type: "illustration", name: "my-drawing", panel: "accent", alt: "What it shows" },
```

To make it follow the theme, replace its hex codes with the colours listed at the top of `js/illustrations.js`. If it doesn't need to, save it as a file and use `type: "image"` instead.

Only paste SVG code you trust, because it can contain scripts.

## Your own theme

Add a line to `js/themes.js`, then use its name as your `theme`. It also appears in the `?customize` panel.

```js
ocean: { accent: "#0B6E99", paper: "#F4F1EA", tint: "#DFE5E6", dark: "#15202B" },
```

## Sizes and spacing

These are in `css/style.css`. Screen sizes come first. The PDF has its own, under `@media print` at the end.
