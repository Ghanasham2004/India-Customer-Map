# Official CodeCrafters - Customer Map Visualizer (India) 🗺️🇮🇳

A high-performance, accurate, and user-friendly web application designed to visualize, geocode, and manage Indian business customer records on an interactive map.

Powered by **[Official CodeCrafters](https://officialcodecrafters.in)**.

---

## 🚀 Key Highlights

- **🗺️ Standard OpenStreetMap**: 100% free, zero watermarks, and zero third-party API keys required. Strictly bounded to India.
- **📍 Zero Lat/Long Required**: Click directly anywhere on the map of India to automatically reverse-geocode town, district, and state.
- **📱 10-Digit Mobile Validation**: Enforces valid 10-digit Indian mobile numbers (starting with 6, 7, 8, or 9) with real-time UI feedback.
- **📊 Two-Way Excel Sync**: Import customer records from `.xlsx` or `.csv` files and export your data back to formatted Excel anytime.
- **📞 Direct Business Outreach**: 1-Click Call (`tel:`) and 1-Click WhatsApp (`https://wa.me/`) with pre-composed customer greeting messages.
- **🔒 100% Local Storage Privacy**: Runs entirely in the client browser with zero tracking servers or external databases.
- **📖 Comprehensive Guide**: Built-in User Guide tab and standalone `guide.html` documentation page.

---

## 📁 File Structure

```
├── index.html        # Main Customer Map Visualizer App
├── style.css         # Executive Design System & Responsive Layout
├── app.js            # Map Logic, Geocoding, Excel Operations & LocalStorage
├── guide.html        # Comprehensive User Guide & Documentation Page
├── .gitignore        # Standard Git Ignore File
└── README.md         # Project Documentation
```

---

## 🛠️ How to Run Locally

No external build tools or dependencies are required. Simply open `index.html` in any modern web browser or serve it using any local HTTP server:

```bash
# Python 3
python3 -m http.server 3000

# Node.js
npx serve .
```

Open `http://localhost:3000` in your browser.

---

## 📋 Excel Schema Format

| Column Header | Required | Example |
|---|---|---|
| `Sr` | Optional | `1, 2, 3` |
| `Name` | **Required** | `Narayan Singh` |
| `Cell` | **Required** | `7568130232` (10 digits) |
| `Location` | **Required** | `Barmer, Rajasthan` |
| `State` | Recommended | `Rajasthan` |

---

## 👨‍💻 Author & Credits

- **Developer**: [Ghanasham2004](https://github.com/Ghanasham2004)
- **Platform**: [Official CodeCrafters](https://officialcodecrafters.in)
