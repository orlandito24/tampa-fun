# Tampa Fun 🗺️✨

**A grown-up's map of Tampa Bay.** Find escape rooms, glow-kayak nights, axe throwing, comedy clubs, speakeasies, ghost walks, food tours, parks, paddle launches and the odd drag show — from St. Petersburg to Wesley Chapel.

> ## 🚀 Try it right now: [orlandito24.github.io/tampa-fun](https://orlandito24.github.io/tampa-fun/)
>
> No install, no signup, no API keys. The link is also pinned as the **Website**
> on this repo's GitHub page.

![Static site](https://img.shields.io/badge/site-GitHub%20Pages-2ea44f?style=flat-square)
![No build step](https://img.shields.io/badge/build-none-needed-ff9f43?style=flat-square)
![Data checked](https://img.shields.io/badge/data-checked%20Dec%206%2C%202026-6c5ce7?style=flat-square)

---

## What you can do

- **Explore like Google Maps** — split view puts search, filters and results on the left and a big map on the right. Tap a pin for details, or switch to **List** or full **Map** view.
- **On phones** — split view shows a map above a draggable results sheet. Tap or drag its handle to pull up the list or give the map more room; the map resizes with the sheet so zooming stays centred on what you're looking at.
- **Find your thing** — 16 categories, from *Escape Rooms* and *Kayak & Paddle* to *Public Beaches*, *Parks & Nature* and *Comedy & Improv*.
- **Filter and sort** — search text, category chips, price, rating, distance (up to 50 miles), open-now, saved-only, and your own submissions. Sort by rating, reviews, distance, price, name or upcoming date.
- **Know before you go** — listings that need a booking, waiver, registration or have seasonal dates wear loud warning badges. One tap opens the provider's own booking page. Every listing also has a **Google search** button if a website looks stale.
- **Make it yours** — 12 theme families (Coral, Sunset, Ocean, Lagoon, Forest, Lavender, Neon, Citrus, Rose, Coffee, Slate, Aurora), each with its own **dark and light mode**. That's 24 looks. Dark is the default.
- **Change the map too** — Dark, Street, Satellite, Topo and Light basemaps, plus optional place labels and roads overlays.
- **Add your own spots** — click **＋ Add** to drop a place or event onto the map with coordinates, category, when/where, price and tags. Yours get a "Yours" badge and a **Mine** filter.

## Things to try first

1. Search `kayak` and open **Glowing Clear Kayak Tour** — check the waiver badge and booking link.
2. Switch the theme to **Neon → Light**, then switch the map to **Satellite** with labels on.
3. Filter **Parks & Nature**, sort by **Nearest first**, and see how far the map reaches.
4. Add your own event, then hit **Mine** to see only your creation.

---

## Run it locally

Just open `index.html` in a browser. Or, for a proper local server:

```bash
cd "Tampa Fun"
python3 -m http.server 8000
# open http://localhost:8000
```

Nothing to compile. No framework, no build tooling, no API keys.

### Embed it anywhere

```html
<iframe
  src="https://orlandito24.github.io/tampa-fun/embed.html"
  title="Tampa Fun activities map"
  style="width:100%;height:720px;border:0;border-radius:14px"
  loading="lazy"
  allowfullscreen></iframe>
```

---

## Data notes (the honest bit)

- **308 researched places + 80 events**, checked against public sources on **December 6, 2026**. Includes 28 public beaches with operating hours, parking and amenities, 40 parks/preserves, 25 kayak/paddle launches and recurring Meetup-style social groups. Two permanently closed venues are hidden from the app.
- Duplicates were removed; coordinates are address/neighborhood-level approximations, not surveyed GPS points.
- Hours, prices and ratings change. Each entry links to an official site and a source; use the built-in **Google search** button to double-check that a place still exists.
- User submissions are stored **in your browser only** (`localStorage`). They are not shared with other people and there is no backend.

## Project files

| File | What it does |
| --- | --- |
| `index.html` | App shell and semantic markup |
| `styles.css` | Layout, theme tokens, components, responsive rules |
| `app.js` | Theme engine, filters, map, details, submissions, calendar export |
| `data.js` | All categories, places, events, flags and booking links |
| `embed.html` | Bare iframe wrapper for embedding |
| `icon.svg`, `manifest.webmanifest` | Favicon + install metadata |

### Tweaking the data

Everything is in `window.TAMPA_FUN_DATA` inside `data.js`:

```js
{
  center: [27.97, -82.49],          // map centre / distance origin
  homeZoom: 10,
  categories: [{ id, label, icon, color }],
  places: [{
    id, name, category, rating, reviews, price,   // 0 = unknown
    neighborhood, address, lat, lng,
    website, source: [urls], note,
    hours: { sun, mon, tue, wed, thu, fri, sat }, // optional
    flags: ['Book online', 'Waiver required'],
    booking: 'https://...',                       // direct booking / waiver page
    closed: true,                                 // hides the listing
    description, tags: [], featured
  }],
  events: [{
    id, name, placeId, category,
    time, duration, price, recurring, description, tags: [],
    source: [urls], flags: [], booking,
    // schedule with ONE of:
    date: 'YYYY-MM-DD',       // fixed date
    weekday: 0,               // next Sunday (0–6)
    dayOffset: 2              // days from today
  }]
}
```

Theme palettes live in `THEME_FAMILIES` in `app.js`; basemap and overlay definitions live in `BASEMAPS` and `applyBasemap()`. Past fixed-date events are hidden automatically.

## iOS release

An unsigned IPA is attached to the
[`v1.0.0-ios` GitHub release](https://github.com/orlandito24/tampa-fun/releases/tag/v1.0.0-ios).
It is a small `WKWebView` wrapper around the live site, built on GitHub's macOS
runner with code signing disabled. **It must be re-signed** (AltStore,
Sideloadly, Xcode, etc.) before it can be installed. Pushing a new GitHub release
rebuilds and attaches a fresh IPA automatically.

## Credits

- [Leaflet 1.9.4](https://leafletjs.com/) (BSD-2-Clause), loaded from unpkg. Pins are drawn individually; only listings at the exact same coordinates share a numbered pin.
- Map tiles © [Esri](https://www.esri.com/) and its data contributors.
- Listings compiled from official venue, tourism and event sources. No tracking, no other external assets.

Made for people who want to do something more interesting than stay in.
