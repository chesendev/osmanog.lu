# osmanog.lu

Static site: Astro, plain CSS, Markdown. No client-side JavaScript.

```
npm install
npm run dev       # with drafts
npm run review    # local build with drafts, in dist-review/
npm run look      # opens every page in a browser, checks it and saves pictures in look/
npm run build     # release build; stops until scripts/launch-check.mjs passes
```

**An entry** is `src/content/entries/<slug>/<ku|tr|en>.md`. One file per language it was written in; never machine-translated. All versions carry the same dates.

| Field | |
|---|---|
| `title` | required |
| `opened`, `closed` | `YYYY-MM` or `YYYY-MM-DD`; no `closed` means it is still open |
| `summary` | up to 160 characters |
| `notes` | words explained beside the text |
| `last` | closing sentences, set large at the end of the page |
| `art` | `dil` or `sir`: a drawing from `src/art/plates.js` |
| `titleLang` | language of the title, when it differs from the text |
| `rights` | `pending` when someone else's text may not be published yet |
| `draft` | `true` keeps it out of the release build |

An entry without text is listed but has no page. The arcs on the home page are drawn from the dates at every build.

The order of the list on the home page is in `src/lib/order.ts`.

Interface text is in `src/lib/i18n.ts`. `src/site.json` holds the public email address and the approval of each language.
Fonts are subsets of Schibsted Grotesk and Literata (SIL OFL 1.1, licences in `public/fonts`). A letter outside the subset falls back to a system font.
