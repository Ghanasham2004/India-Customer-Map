# India Customer Map

A lightweight, open-source web app for plotting, searching, and contacting customers across India on OpenStreetMap. It runs purely in the browser today with no build step or API keys, and is structured so contributors can easily fork it or plug in their own backend later.

**Live Demo:** [https://ghanasham2004.github.io/India-Customer-Map/](https://ghanasham2004.github.io/India-Customer-Map/)  
**User Guide:** [guide.html](https://ghanasham2004.github.io/India-Customer-Map/guide.html)

![India Customer Map preview](docs/images/app-preview.jpg)

## Features

- **OpenStreetMap bounded to India**: Standard OpenStreetMap tiles with clustering, hover tooltips, and draggable pins constrained to India (`6.0°N–37.5°N`, `68.0°E–97.5°E`).
- **Click-to-pin & reverse geocoding**: Click anywhere on the map to add a customer directly. Uses a built-in Indian city gazetteer first and falls back to Nominatim reverse geocoding.
- **Excel & CSV import/export**: Drag-and-drop `.xlsx`, `.xls`, or `.csv` files powered by SheetJS, with flexible header matching and one-click `.xlsx` export.
- **Indian mobile validation**: Strips pasted `+91` or leading `0` prefixes and validates 10-digit numbers starting with `6–9` in real time.
- **Quick outreach**: One-click `tel:` call links, pre-filled WhatsApp links (`wa.me/91...`), and clipboard copy.
- **Pluggable storage**: Currently saves to browser `localStorage` through a single `storageAdapter` in `js/app.js` so a backend can be swapped in cleanly.
- **Light & dark themes**: Persisted across reloads in both the main app and `guide.html`.

## Spreadsheet Format

| Column | Required | Example | Notes |
| --- | --- | --- | --- |
| `Sr` | Optional | `1` | Serial number or internal ID |
| `Name` | Yes | `Narayan Singh` | Customer or business name |
| `Cell` | Yes | `9820123456` | 10-digit Indian mobile number |
| `Location` | Yes | `Barmer, Rajasthan` | City, town, or district |
| `State` | Recommended | `Rajasthan` | Used for state filter chips |

Alternative headers such as `Customer`, `Client`, `Mobile`, `Phone`, `Contact`, `City`, `Place`, and `Address` are also recognized during import. Ready-to-test files are in [`excel/sample_customers.csv`](excel/sample_customers.csv) and [`excel/sample_customers.xlsx`](excel/sample_customers.xlsx).

## Project Structure

```text
India-Customer-Map/
├── index.html                    # Main application shell
├── guide.html                    # Standalone user guide and template generator
├── css/
│   ├── tokens.css                # Shared design tokens and reset
│   ├── style.css                 # Main app layout and components
│   └── guide.css                 # Standalone guide page styles
├── js/
│   ├── app.js                    # Map, gazetteer, geocoding, Excel sync, storageAdapter
│   └── guide.js                  # Guide page interactions and template downloads
├── excel/
│   ├── sample_customers.csv      # Sample CSV import file
│   └── sample_customers.xlsx     # Sample Excel import file
├── docs/
│   └── images/
│       └── app-preview.jpg       # Application screenshot
├── CONTRIBUTING.md               # Contribution guide & backend extension notes
├── LICENSE                       # MIT License
└── README.md
```

## Getting Started

No installation or bundler is required. Serve the directory locally:

```bash
git clone git@github.com:Ghanasham2004/India-Customer-Map.git
cd India-Customer-Map
python3 -m http.server 3000
```

Open `http://localhost:3000` in your browser. You can also open `index.html` directly via `file://`, or use `npx serve .`.

### Quick Usage

1. Open the **Excel** tab and import a spreadsheet from `excel/`, click **Load Demo Data (6 Rows)**, or click anywhere on the map to drop your first pin.
2. Filter by state chip or search by name, phone, location, or state in the **Directory** tab.
3. Drag pins on the map to fine-tune coordinates; changes save automatically.
4. Open [guide.html](https://ghanasham2004.github.io/India-Customer-Map/guide.html) for the standalone user manual, FAQ, and CSV/XLSX template downloader.

## Open Source & Future Backend Roadmap

Right now everything runs client-side with zero backend costs. If you want to build on top of this repo or add multi-user persistence, see [CONTRIBUTING.md](CONTRIBUTING.md) for the customer schema and the `storageAdapter` seam in `js/app.js`.

Planned/welcome ideas:
- Optional backend adapters (Node/Express REST API, Supabase, Firebase, or IndexedDB)
- User authentication and team-shared maps
- Expanded Indian town and pin-code gazetteer
- GeoJSON / KML export and custom marker categories

## Privacy & Storage

Customer data is stored locally in `localStorage` under `official_codecrafters_customers_v1`. No customer records are sent to a backend server. The only outbound network calls are map tiles from OpenStreetMap, CDN libraries (Leaflet, MarkerCluster, SheetJS, Google Fonts), and optional Nominatim geocoding requests when a location is not found in the local gazetteer.

## GitHub Pages Deployment

1. Open repository **Settings** → **Pages**.
2. Under **Build and deployment**, select the `main` branch and root `/` folder.
3. Save and visit `https://ghanasham2004.github.io/India-Customer-Map/`.

## Author

Built by [Ghanasham Audumbar Irshetti](https://github.com/Ghanasham2004) — [Official CodeCrafters](https://officialcodecrafters.in).

## License

Released under the [MIT License](LICENSE).
