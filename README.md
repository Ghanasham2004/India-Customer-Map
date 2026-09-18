<div align="center">

# 🗺️ Official CodeCrafters — Customer Map Visualizer (India)

**A high-precision, privacy-first, zero-watermark Indian Customer Geographic Intelligence & Outreach Platform.**

[![OpenStreetMap](https://img.shields.io/badge/Basemap-Standard%20OpenStreetMap-10b981.svg?style=for-the-badge&logo=openstreetmap&logoColor=white)](https://www.openstreetmap.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-f7df1e.svg?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Leaflet](https://img.shields.io/badge/Leaflet-v1.9.4-199900.svg?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![LocalStorage](https://img.shields.io/badge/Storage-100%25%20Local%20Storage-3b82f6.svg?style=for-the-badge&logo=databricks&logoColor=white)](#-data-privacy--local-storage)
[![Platform](https://img.shields.io/badge/Platform-Official%20CodeCrafters-fd7e14.svg?style=for-the-badge)](https://officialcodecrafters.in)

<br/>

[**Explore Documentation (`guide.html`)**](guide.html) &bull; [**Official CodeCrafters Platform**](https://officialcodecrafters.in)

</div>

---

## 🌟 Overview

The **Official CodeCrafters Customer Map Visualizer** is a lightweight, zero-dependency web application engineered specifically for Indian businesses, field operations, and sales teams. It enables users to map, visualize, geocode, and contact customers across all 28 states and 8 Union Territories of India with zero technical friction.

### 🚫 The Problem It Solves:
1. **No Latitude/Longitude Knowledge Required**: End users don't know decimal coordinates; they only know customer addresses or city names.
2. **Zero Diagonal Watermarks**: Free commercial basemaps (like Carto) inject disruptive `"API KEY REQUIRED"` watermarks across Indian territory. This platform locks into clean, official Standard OpenStreetMap tiles.
3. **Data Sovereignty & Privacy**: Customer phone numbers and addresses are never sent to third-party databases; everything stays 100% inside the user's local browser storage.
4. **Instant Outreach**: Direct 1-click calling and customized WhatsApp messaging straight from customer pins and cards.

---

## ⚡ Core Features

- **🗺️ Standard OpenStreetMap (Clean & Watermark-Free)**:
  - Official OpenStreetMap raster tiles strictly constrained to the Indian subcontinent (`6.0°N` to `37.5°N`, `68.0°E` to `97.5°E`).
  - No API keys or credit cards required.

- **📍 Click-to-Pin with Reverse Geocoding**:
  - Click anywhere on the map of India to drop a customer pin.
  - Automatically queries OpenStreetMap Nominatim to resolve the town/city, district, and state.

- **📱 Strict 10-Digit Mobile Number Validation**:
  - Validates valid Indian numbering plan series (`^[6-9]\d{9}$`).
  - Automatically strips pasted country codes (`+91`) or leading zeros (`0`).
  - Real-time visual validation status badge (`10 digits` &rarr; `X/10 digits` &rarr; `✓ Valid 10-digit`).

- **📊 Two-Way Excel & CSV Synchronization**:
  - Drag-and-drop spreadsheet upload (`.xlsx`, `.xls`, `.csv`).
  - Flexible column header recognition (`Name`, `Cell`, `Location`, `State`).
  - 1-Click download of a ready-to-use formatted Excel template.
  - 1-Click export of current local storage back to `.xlsx`.

- **📞 Direct Business Outreach**:
  - **Phone Call**: 1-click `tel:` link initiates calls on mobile or desktop VoIP.
  - **WhatsApp**: 1-click `https://wa.me/91...` initiates chats with personalized pre-filled customer greetings.

- **⚡ Offline Indian Gazetteer**:
  - Built-in sub-millisecond geocoding dictionary for key commercial hubs in Rajasthan, Gujarat, Maharashtra, Delhi, Karnataka, Tamil Nadu, and West Bengal.

- **🌓 Dynamic Light & Dark Mode**:
  - Seamless theme toggle branded with Official CodeCrafters executive styling (Slate & crisp white surfaces, surgical `#fd7e14` orange accents).

---

## 📋 Excel Spreadsheet Format

When importing an Excel or CSV file, use the following column format:

| Column Name | Required | Example | Description |
|---|---|---|---|
| `Sr` | Optional | `1, 2, 3` | Serial number or internal customer ID |
| `Name` | **Required** | `Narayan Singh` | Customer or company name |
| `Cell` | **Required** | `7568130232` | 10-digit mobile number |
| `Location` | **Required** | `Barmer, Rajasthan` | City, district, or area in India |
| `State` | Recommended | `Rajasthan` | Used for state-level quick filtering |

> **Alternative Header Support**: The parser also automatically recognizes `Customer Name`, `Mobile`, `Phone`, `Contact`, `Address`, and `City`.

---

## 🗂️ Project Structure

```
India-Customer-Map/
├── index.html        # Main Customer Map Visualizer Application
├── style.css         # Design System, Tokens, Animations & Responsive Styles
├── app.js            # Leaflet Map Setup, Gazetteer, Geocoding & LocalStorage
├── guide.html        # Standalone Documentation & Template Generator Page
├── README.md         # Project Documentation & Architecture
└── .gitignore        # Standard ignore rules
```

---

## 🚀 Quick Start (Local Setup)

This project requires **no build step, no npm packages, and no compiler**.

### Option 1: Python HTTP Server (Recommended)
```bash
# Clone the repository
git clone git@github.com:Ghanasham2004/India-Customer-Map.git
cd India-Customer-Map

# Run Python 3 server
python3 -m http.server 3000
```
Open **`http://localhost:3000`** in your browser.

### Option 2: Node.js (npx)
```bash
npx serve .
```

### Option 3: Direct Browser File
Double-click `index.html` to run directly via `file://`.

---

## 🔒 Data Privacy & Local Storage

- **100% Client-Side**: Customer records are saved strictly in your browser's `localStorage` (`official_codecrafters_customers_v1`).
- **No Cloud Database**: No customer phone numbers or locations are transmitted to external databases or analytics trackers.
- **Full Data Ownership**: You can export your data to Excel or wipe your local storage at any time from the **Excel Sync** or **Guide** tabs.

---

## 🌐 Deploy to GitHub Pages

To host this visualizer for free on GitHub Pages:
1. Go to your repository **Settings** &rarr; **Pages**.
2. Under **Build and deployment** &rarr; **Branch**, select `main` and root `/`.
3. Click **Save**.
4. Your application will be live at `https://ghanasham2004.github.io/India-Customer-Map/`!

---

## 👨‍💻 Author & Credits

- **Developer**: [Ghanasham Audumbar Irshetti (Ghanasham2004)](https://github.com/Ghanasham2004)
- **Organization**: [Official CodeCrafters](https://officialcodecrafters.in)
- **License**: Open Source for commercial and personal use.
