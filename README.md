# Tampa Fun

A map-first guide to **adult activities across the Tampa Bay area** — from St.
Petersburg and Clearwater through Tampa and Ybor City out to Brandon, Wesley
Chapel, New Tampa and the nature parks beyond. Find escape rooms, roller and ice
skating, axe throwing, comedy, live music, breweries and speakeasies, arcades,
ghost tours, food crawls, kayak launches and parks.

It looks and behaves like a small Google Maps: pins, popups, list + map views,
filters, sorting, saved favorites, and deep links. It is a plain static website
(HTML + CSS + JavaScript) with **no build step and no API keys**.

> **Data notice:** Listings were compiled and re-verified from public sources on
> **December 6, 2026**. Duplicates were removed, dead links replaced and stale
> entries updated (for example, The Palladium is closed for renovation until
> fall 2027, the south Skyway pier is closed beyond the bait shop, and two
> permanently closed venues are hidden). Every entry keeps an official website
> and source links. Coordinates are address/neighborhood-level approximations,
> and hours, prices and ratings can change — verify on the official site.

## Run it

Option A — open `index.html` directly in a browser.

Option B — serve the folder (recommended, so links and manifests behave):

```bash
cd "Tampa Fun"
python3 -m http.server 8000
# visit http://localhost:8000
```

Deploy by copying the whole folder to any static host (GitHub Pages, Netlify,
Cloudflare Pages, Nginx, S3, etc.). There is nothing to compile.

### Embed on another site

Use `embed.html` as a full-frame wrapper, or point an iframe straight at the app:

```html
<iframe
  src="https://your-domain.example/tampa-fun/embed.html"
  title="Tampa Fun activities map"
  style="width:100%;height:720px;border:0;border-radius:14px"
  loading="lazy"
  allowfullscreen></iframe>
```

The layout is responsive with **Split / List / Map** toggles (Split is first and
the default):

- **Split** — Google-Maps-style layout: search, filters and results in a left
  panel, map filling the majority of the screen on the right. On phones it
  becomes a map with a results bottom sheet whose search sits at the top.
- **List** — a clean, full-width results view (two columns on wide screens) with
  filters collapsed. A small floating map preview keeps you oriented; click
  **Open full map** to expand it.
- **Map** — full-screen map, with the search field in the header.

## Features

- **12 theme families × 2 modes = 24 appearances**, with **dark mode as the
  default**. Coral, Sunset, Ocean, Lagoon, Forest, Lavender, Neon, Citrus, Rose,
  Coffee, Slate and Aurora each have their own dark and light palette. Pick a
  family and switch its mode independently in the header picker; every surface —
  cards, controls, dialogs, Leaflet popups and map chrome — follows it.
- **Map layers**: choose Dark, Street, Satellite, Topo or Light basemaps, plus
  optional Place labels and Roads overlays. Zoom is capped at each provider's
  cached level and real tiles are scaled beyond it, so Esri's grey "Map data not
  yet available" placeholder tiles never appear. Theme and map choices are
  saved in `localStorage`.
- **Interactive map** (Leaflet + Esri tiles) with colored, category-coded pins,
  rating badges and clustered pins at wide zoom levels. Event pins use a dashed
  border.
- **Filters**: free-text search, activity type (places / events), multiple
  categories, minimum rating, maximum price, distance (up to 50 miles from
  central Tampa), open-now, and saved-only.
- **Sorting**: recommended, highest rated, most reviewed, nearest, price
  low→high / high→low, name, and upcoming events.
- **Result headers answer the essentials**: **what** (category),
  **when** (event date/time or today's hours) and **where** (venue or
  neighborhood + distance) before the description.
- **Rich details**: description, rating (or "not yet rated"), price,
  neighborhood, distance, full address, published hours, tags, directions,
  official site and source links, save button, shareable link, and "add to
  calendar" (.ics) for events.
- **194 researched places and 47 events** across 15 categories, including parks
  and kayak/paddle spots. Duplicates were removed and time-sensitive details
  re-checked on December 6, 2026.
- **Booking / waiver awareness**: listings that need advance registration, a
  signed waiver, online booking, a ticket, or have seasonal dates carry warning
  badges such as **Book online**, **Waiver required**, **Registration required**
  and **Time-sensitive**. The detail panel includes a **Book / register** button
  linking directly to the provider's own booking or waiver page.
- **Dead-link fallback**: every detail panel has a **Google search** button using
  the listing name and area, so users can verify whether a venue still exists or
  find a current site when an official link is stale. Cards also have a small 🔎
  button for the same search.
- **User submissions**: click **＋ Add** to create your own place or event. Enter
  what/when/where, coordinates (or use the current map centre), price, website
  and tags. Submissions appear in the list, filters and map with a **Yours**
  badge, can be isolated with **Mine**, and can be deleted from their detail
  panel. They are stored in this browser's `localStorage` — this is a local
  system, not a shared backend.
- **Favorites** saved in `localStorage`, with a "Saved" toggle.
- **Deep links**: `#item/<id>` opens a specific listing; the Copy link button
  uses it.
- **Accessibility**: semantic landmarks, labeled controls, keyboard-operable
  cards and pins, focus styles, `aria-live` result counts and toasts, and
  reduced-motion support.
- **Offline-friendly UI**: filters, list and favorites work without network
  access; only map tiles require internet, and a note explains this if tiles
  fail.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App shell and semantic markup |
| `styles.css` | Layout, base dark/light tokens, components, responsive rules |
| `app.js` | Theme engine, filtering, sorting, map, details, favorites, calendar export |
| `data.js` | 15 categories, 194 researched places, 47 events, sources, flags, booking links |
| `embed.html` | Bare iframe wrapper for embedding |
| `icon.svg`, `manifest.webmanifest` | Favicon + PWA metadata |

## Updating the data

Everything lives in `data.js` as `window.TAMPA_FUN_DATA`:

```js
{
  center: [27.97, -82.49],          // map center / distance origin
  homeZoom: 10,
  categories: [{ id, label, icon, color }, ...],
  places: [{
    id, name, category, rating, reviews, price,       // 0 = unknown/unrated
    neighborhood, address, lat, lng,
    website, source: [urls], note,
    hours: { sun, mon, tue, wed, thu, fri, sat },    // optional; "17:00–22:00" or ""
    flags: [],                                       // e.g. "Book online", "Waiver required"
    booking: 'https://...',                          // direct booking / waiver page
    closed: true,                                    // hides a permanently closed venue
    description, tags: [], featured: boolean
  }, ...],
  events: [{
    id, name, placeId, category,
    time, duration, price, recurring, description, tags: [], source: [urls],
    // schedule ONE of these:
    date: 'YYYY-MM-DD',       // fixed-date event
    weekday: 0,               // next occurrence of 0=Sun … 6=Sat
    dayOffset: 2              // days from today
  }, ...]
}
```

Notes:

- Event coordinates, address and hours come from `placeId`, so every event must
  reference an existing place.
- Fixed-date events in the past are hidden automatically; weekly and offset
  events always show an upcoming occurrence.
- A category's `id` in a place/event must match a category in `categories`.
- `rating: 0` and `price: 0` render as "New" / "Price n/a" rather than fake
  values; the rating filter only applies to entries with a rating.
- Theme palettes live in `THEME_FAMILIES` in `app.js`; each family supplies its
  own dark and light accent/neutral colors.
- Map tile paths live in `BASEMAPS` and the overlay definitions in
  `applyBasemap()` in `app.js`; for high-traffic deployments use your own tile
  provider and keep the required attribution.

## Third-party assets

- [Leaflet 1.9.4](https://leafletjs.com/) (BSD-2-Clause), loaded from unpkg CDN.
- [Leaflet.markercluster 1.5.3](https://github.com/Leaflet/Leaflet.markercluster) (BSD-2-Clause), loaded from unpkg CDN.
- Map tiles © [Esri](https://www.esri.com/) and its data contributors.

No other external assets or tracking are used.
