# Rules of osmanog.lu

The measure for every change. Read this before you write, draw or restyle anything. Where another document disagrees, this one wins; where the owner says something new, he wins, and this file is updated in the same pull request.

## 1. The idea

The name is written **Osmanoğlu**, the address **osmanog.lu**: the mark above the g leaves, a dot arrives. The ğ is silent and makes the o before it longer. In Kurmancî a hat does that work: ê, î, û. The site is made of these few things: the breve ˘, the hat ˆ, the dot, the arc, and the letters under them. Culture shows through language and letters, never through ornament.

## 2. Drawing

**Start from the letter.** Look first for the idea in the word itself: a letter, its mark, its missing dot, its place in the line. If the word gives nothing, take one plain object or one structure that is really in the subject. A portrait, a costume or a scene is not how this site draws.

A drawing is allowed when all three answers are yes:

1. Can you say it as one sentence with a verb? *The hat closes over the dot.*
2. Would it be wrong on any other page?
3. Does the idea collapse when you remove one part? If a part can go, it goes.

**Making it**

- One idea, one ground, one line colour, one accent. The accent falls once, where the meaning turns.
- Grounds: paper `#EFF1F0`, blue `#1F3FD0`, pink `#F3C6CF`, green `#0E5A46`. On paper and pink the accent is blue; on blue and green it is pink.
- At most two stroke widths. Square ends. Arcs keep the open curve of the breve.
- Flat shapes. No texture, shadow, transparency, gradient or outline around a filled shape.
- Letters are outlines of Schibsted Grotesk 500, in the sizes and baselines of real type.
- It must still read at 80 px wide and in greyscale.
- An entry without a drawing is complete. Never add one to fill space.

**Tried and rejected; do not bring back**

| What | Why |
|---|---|
| Strokes standing around a round letter (a lion's mane on ê) | Reads as a sun with rays, a loaded sign here |
| A full arc under dots or under a gap | Reads as a smile. Use half an arc for something open |
| Red, yellow and green together | Reads as a flag |
| A pattern that fits several entries | Decoration |
| Cream, terracotta, contour lines, glass, dark theme | Belongs to chesen.dev |
| Hats coloured in running text | Confetti. Only headings and drawings |

## 3. Page

- The left edge of the ğ is the axis. Text, titles and the g of the closing address stand on it.
- Schibsted Grotesk for names, titles and small facts; Literata for reading. No third typeface.
- Blue belongs to the marks, to the accent of a drawing and to focus outlines. Links are ink with an underline.
- Empty space left of the axis is part of the page. Do not fill it.
- No cards, boxes, rules, shadows, icons, badges, uppercase labels or scroll effects. No client-side JavaScript.
- Before adding anything, try size, distance or wording. Then try removing.

## 4. Words

- A reference is not explained: no sentence about why it is there or what a drawing means. Author, source and translation are enough.
- No Turkish glosses on Kurmancî pages.
- Short, plain sentences. No titles for the owner, no praise, no invented memory, opinion, date or quotation.
- The owner's wording is kept as he gave it. Say what looks wrong; do not change it silently.
- A new language version is written only when he asks for it, and he reads it before it is published.
- Fixed Kurmancî terms: *zanista kombersê*, *endezyariya paşxaneyê*, *pêşdebirina paşxaneyê*, *teknolojiya darayî*, *çalakî* (event), *Îlon*, *Pûşper*, *kumik* (the hat). Months in dates are numbers.
- Every change of language carries `lang`.

## 5. Decided by the owner

- Kurmancî at `/`; a plain `KU | TR | EN` selector; German is named but has no edition.
- Home page: name, arc with its two ends named, text, one list in story order (`src/lib/order.ts`), the word *Kurdî*, the address. Drawings live on the entry pages only.
- Medes, Ecbatana and Zagros may be drawn, also as symbols. Any other political or historical symbol: ask first.

## 6. Working

- **One conversation, one folder.** Several conversations work on this site at once. Never edit in a checkout that another one may be using: `git fetch`, then `git worktree add <new folder> -b <branch> origin/main`. Local `main` is often old; `origin/main` is what is live.
- Stage the files you changed by name. Never `git add -A` or a whole folder.
- Show a new drawing or page to the owner as a picture before opening a pull request.
- `npm run check`, `npm run build`, then `npm run look`: it opens every page at 12 widths, checks the axis, overflow, links and accessibility, and saves pictures in `look/`. Look at the pictures. A passing check is not a good page.
- Push, pull request, merge and anything else that publishes: ask each time.
