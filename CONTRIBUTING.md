# Contributing

Thanks for helping improve **India Customer Map**. This project is intentionally lightweight (plain HTML, CSS, and vanilla JS with no build step) so anyone can fork it, extend it, or connect a backend.

## Local Setup

```bash
git clone git@github.com:Ghanasham2004/India-Customer-Map.git
cd India-Customer-Map
python3 -m http.server 3000
```

Open `http://localhost:3000` in your browser.

## Folder Layout

- `index.html` — Main app shell and tab layout
- `guide.html` — Standalone user guide and template generator
- `css/tokens.css` — Shared color, radius, shadow, and typography tokens
- `css/style.css` — Main app layout and components
- `css/guide.css` — Standalone guide page styles
- `js/app.js` — Map initialization, gazetteer, geocoding, validation, Excel sync, and storage adapter
- `js/guide.js` — Guide page theme toggle, FAQ accordion, and template downloads
- `excel/` — Sample CSV and XLSX files for testing imports
- `docs/images/` — Screenshots used in documentation

## Extending with a Backend

Today the app persists data in `localStorage`. All read/write calls go through `storageAdapter` in `js/app.js`:

- `loadCustomers()` → return an array of customer records
- `saveCustomers(records)` → persist the updated array
- `loadGeoCache()` / `saveGeoCache(cache)` → cache resolved coordinates

To connect a REST API, Supabase, Firebase, or IndexedDB backend, replace those methods inside `storageAdapter` (and convert callers to `async`/`await` if your backend is asynchronous).

### Customer Record Schema

```json
{
  "id": 1,
  "sr": 1,
  "name": "Example Customer",
  "cell": "9820123456",
  "location": "Barmer, Rajasthan",
  "state": "Rajasthan",
  "lat": 25.7521,
  "lng": 71.3967
}
```

## Ideas for Contributions

- REST API / Supabase / Firebase sync adapter with optional auth
- More cities, towns, and pin-code lookup in the offline gazetteer
- Export to GeoJSON / KML for GIS tools
- Custom map marker colors or tags per customer category
- Automated browser/E2E tests (e.g. Playwright)

## Pull Request Checklist

- Keep changes focused and avoid unnecessary build tools or heavy dependencies.
- Run `node --check js/app.js` to confirm there are no syntax errors.
- Test both light and dark themes, mobile sidebar toggle, and Excel import/export.
- Do not commit real customer names, phone numbers, or API keys.
