/**
 * India Customer Map Visualizer - Clean, Accurate & User-Friendly UX
 * Focused strictly on India with LocalStorage Persistence & Excel Operations
 */

// =============================================================================
// 1. CONSTANTS & STRICT INDIA BOUNDS
// =============================================================================
const STORAGE_KEY = 'official_codecrafters_customers_v1';
const THEME_KEY = 'bharatviz_theme_v5';
const GEO_CACHE_KEY = 'bharatviz_geocache_v5';

// Strict Bounding box covering India
const INDIA_SOUTH_WEST = [6.0, 68.0];
const INDIA_NORTH_EAST = [37.5, 97.5];
const INDIA_BOUNDS = L.latLngBounds(INDIA_SOUTH_WEST, INDIA_NORTH_EAST);
const INDIA_DEFAULT_CENTER = [22.8, 79.5];

// Sample customer records matching spreadsheet format (used only when user clicks "Load Demo Data")
const SAMPLE_CUSTOMERS = [
  {
    id: 1,
    sr: 1,
    name: "Narayan singh",
    cell: "7568130232",
    location: "Barmar-Rajastan",
    state: "Rajasthan",
    lat: 25.7521,
    lng: 71.3967
  },
  {
    id: 2,
    sr: 2,
    name: "Narendra singh",
    cell: "7073851200",
    location: "Lakhesher -Rajastan",
    state: "Rajasthan",
    lat: 28.0984,
    lng: 73.9100
  },
  {
    id: 3,
    sr: 3,
    name: "rawal singh",
    cell: "8949935002",
    location: "Lakhesher -Rajastan",
    state: "Rajasthan",
    lat: 28.1150,
    lng: 73.9250
  },
  {
    id: 4,
    sr: 4,
    name: "Mahendra Singh",
    cell: "8637608282",
    location: "Barmar rajastan",
    state: "Rajasthan",
    lat: 25.7650,
    lng: 71.4100
  },
  {
    id: 5,
    sr: 5,
    name: "Sanjay Kumar",
    cell: "9303925322",
    location: "Bhimgunda gujrat",
    state: "Gujarat",
    lat: 22.2500,
    lng: 69.8000
  },
  {
    id: 6,
    sr: 6,
    name: "Dinesh kumar",
    cell: "8097893948",
    location: "Dwaraka gujrat",
    state: "Gujarat",
    lat: 22.2442,
    lng: 68.9685
  }
];

// Offline Indian Gazetteer for zero-latency, high precision
const INDIAN_GAZETTEER = {
  // Rajasthan
  "barmer": { name: "Barmer", lat: 25.7521, lng: 71.3967, state: "Rajasthan" },
  "barmar": { name: "Barmer", lat: 25.7521, lng: 71.3967, state: "Rajasthan" },
  "lakhesher": { name: "Lakhasar", lat: 28.0984, lng: 73.9100, state: "Rajasthan" },
  "lakhasar": { name: "Lakhasar", lat: 28.0984, lng: 73.9100, state: "Rajasthan" },
  "likhmisar": { name: "Likhmisar", lat: 28.0984, lng: 73.9100, state: "Rajasthan" },
  "jaipur": { name: "Jaipur", lat: 26.9124, lng: 75.7873, state: "Rajasthan" },
  "jodhpur": { name: "Jodhpur", lat: 26.2389, lng: 73.0243, state: "Rajasthan" },
  "bikaner": { name: "Bikaner", lat: 28.0229, lng: 73.3119, state: "Rajasthan" },
  "udaipur": { name: "Udaipur", lat: 24.5854, lng: 73.7125, state: "Rajasthan" },
  "kota": { name: "Kota", lat: 25.2138, lng: 75.8648, state: "Rajasthan" },
  "ajmer": { name: "Ajmer", lat: 26.4499, lng: 74.6399, state: "Rajasthan" },
  "bhilwara": { name: "Bhilwara", lat: 25.3407, lng: 74.6313, state: "Rajasthan" },
  "alwar": { name: "Alwar", lat: 27.5530, lng: 76.6346, state: "Rajasthan" },
  "sikar": { name: "Sikar", lat: 27.6094, lng: 75.1399, state: "Rajasthan" },
  "jaisalmer": { name: "Jaisalmer", lat: 26.9157, lng: 70.9083, state: "Rajasthan" },
  "pali": { name: "Pali", lat: 25.7711, lng: 73.3234, state: "Rajasthan" },

  // Gujarat
  "dwarka": { name: "Dwarka", lat: 22.2442, lng: 68.9685, state: "Gujarat" },
  "dwaraka": { name: "Dwarka", lat: 22.2442, lng: 68.9685, state: "Gujarat" },
  "bhimgunda": { name: "Bhimguda", lat: 22.2500, lng: 69.8000, state: "Gujarat" },
  "bhimguda": { name: "Bhimguda", lat: 22.2500, lng: 69.8000, state: "Gujarat" },
  "ahmedabad": { name: "Ahmedabad", lat: 23.0225, lng: 72.5714, state: "Gujarat" },
  "surat": { name: "Surat", lat: 21.1702, lng: 72.8311, state: "Gujarat" },
  "vadodara": { name: "Vadodara", lat: 22.3072, lng: 73.1812, state: "Gujarat" },
  "rajkot": { name: "Rajkot", lat: 22.3039, lng: 70.8022, state: "Gujarat" },
  "bhavnagar": { name: "Bhavnagar", lat: 21.7645, lng: 72.1519, state: "Gujarat" },
  "jamnagar": { name: "Jamnagar", lat: 22.4707, lng: 70.0577, state: "Gujarat" },
  "junagadh": { name: "Junagadh", lat: 21.5222, lng: 70.4579, state: "Gujarat" },
  "gandhinagar": { name: "Gandhinagar", lat: 23.2156, lng: 72.6369, state: "Gujarat" },
  "bhuj": { name: "Bhuj", lat: 23.2420, lng: 69.6669, state: "Gujarat" },

  // Maharashtra
  "mumbai": { name: "Mumbai", lat: 19.0760, lng: 72.8777, state: "Maharashtra" },
  "pune": { name: "Pune", lat: 18.5204, lng: 73.8567, state: "Maharashtra" },
  "nagpur": { name: "Nagpur", lat: 21.1458, lng: 79.0882, state: "Maharashtra" },
  "nashik": { name: "Nashik", lat: 19.9975, lng: 73.7898, state: "Maharashtra" },
  "thane": { name: "Thane", lat: 19.2183, lng: 72.9781, state: "Maharashtra" },
  "aurangabad": { name: "Aurangabad", lat: 19.8762, lng: 75.3433, state: "Maharashtra" },
  "solapur": { name: "Solapur", lat: 17.6599, lng: 75.9064, state: "Maharashtra" },
  "kolhapur": { name: "Kolhapur", lat: 16.7050, lng: 74.2433, state: "Maharashtra" },
  "nanded": { name: "Nanded", lat: 19.1383, lng: 77.3210, state: "Maharashtra" },

  // Other India Hubs
  "delhi": { name: "Delhi", lat: 28.6139, lng: 77.2090, state: "Delhi" },
  "new delhi": { name: "New Delhi", lat: 28.6139, lng: 77.2090, state: "Delhi" },
  "bengaluru": { name: "Bengaluru", lat: 12.9716, lng: 77.5946, state: "Karnataka" },
  "bangalore": { name: "Bengaluru", lat: 12.9716, lng: 77.5946, state: "Karnataka" },
  "hyderabad": { name: "Hyderabad", lat: 17.3850, lng: 78.4867, state: "Telangana" },
  "chennai": { name: "Chennai", lat: 13.0827, lng: 80.2707, state: "Tamil Nadu" },
  "kolkata": { name: "Kolkata", lat: 22.5726, lng: 88.3639, state: "West Bengal" },
  "lucknow": { name: "Lucknow", lat: 26.8467, lng: 80.9462, state: "Uttar Pradesh" },
  "kanpur": { name: "Kanpur", lat: 26.4499, lng: 80.3319, state: "Uttar Pradesh" },
  "indore": { name: "Indore", lat: 22.7196, lng: 75.8577, state: "Madhya Pradesh" },
  "bhopal": { name: "Bhopal", lat: 23.2599, lng: 77.4126, state: "Madhya Pradesh" },
  "patna": { name: "Patna", lat: 25.5941, lng: 85.1376, state: "Bihar" },
  "chandigarh": { name: "Chandigarh", lat: 30.7333, lng: 76.7794, state: "Punjab" },
  "kochi": { name: "Kochi", lat: 9.9312, lng: 76.2673, state: "Kerala" }
};

const STATE_ALIASES = {
  "rajastan": "Rajasthan",
  "rajasthan": "Rajasthan",
  "gujrat": "Gujarat",
  "gujarat": "Gujarat",
  "maharashtra": "Maharashtra",
  "mp": "Madhya Pradesh",
  "up": "Uttar Pradesh",
  "delhi": "Delhi",
  "punjab": "Punjab",
  "haryana": "Haryana",
  "karnataka": "Karnataka",
  "tamil nadu": "Tamil Nadu",
  "kerala": "Kerala",
  "west bengal": "West Bengal",
  "bihar": "Bihar",
  "assam": "Assam",
  "odisha": "Odisha",
  "telangana": "Telangana"
};

// =============================================================================
// 2. APPLICATION STATE
// =============================================================================
let customers = [];
let map = null;
let markerClusterGroup = null;
let currentTileLayer = null;
let customerMarkersMap = new Map();
let activeStateFilter = 'ALL';
let searchQuery = '';
let isPickOnMapMode = false;
let geoCache = {};
let activeMapAddPopup = null;

const TILE_LAYERS = {
  'osm': 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
};

// =============================================================================
// 3. INITIALIZATION
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadGeoCache();
  loadCustomersFromStorage();
  initMap();
  initEventListeners();
  renderApp();
  
  setTimeout(() => {
    fitIndiaMap();
  }, 400);
});

function loadGeoCache() {
  try {
    const raw = localStorage.getItem(GEO_CACHE_KEY);
    if (raw) geoCache = JSON.parse(raw);
  } catch (e) {
    geoCache = {};
  }
}

function saveGeoCache() {
  try {
    localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(geoCache));
  } catch (e) {
    console.warn('GeoCache write failed', e);
  }
}

function loadCustomersFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        customers = parsed;
        return;
      }
    }
  } catch (e) {
    console.error('Error reading localStorage:', e);
  }

  // Start with 0 customers by default! Clean slate as requested
  customers = [];
  saveCustomersToStorage();
}

function saveCustomersToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
    showToast('Failed to save to local storage', 'error');
  }
}

// =============================================================================
// 4. MAP SETUP (STRICTLY INDIA)
// =============================================================================
function initMap() {
  // Constrain bounds hard to India
  map = L.map('map', {
    center: INDIA_DEFAULT_CENTER,
    zoom: 5,
    minZoom: 4.5,
    maxZoom: 18,
    maxBounds: INDIA_BOUNDS,
    maxBoundsViscosity: 1.0,
    zoomControl: false
  });

  // Re-position zoom controls cleanly in top-right
  L.control.zoom({ position: 'topright' }).addTo(map);

  // Set Standard OpenStreetMap (Accurate, 100% Free, No Watermark, No API Key)
  setMapTileLayer('osm');

  // Marker Cluster Group
  markerClusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 40,
    spiderfyOnMaxZoom: true,
    zoomToBoundsOnClick: true,
    iconCreateFunction: (cluster) => {
      const count = cluster.getChildCount();
      return L.divIcon({
        html: `<div class="cluster-custom-bubble">${count}</div>`,
        className: '',
        iconSize: L.point(34, 34)
      });
    }
  });

  map.addLayer(markerClusterGroup);

  // Map Click Listener (for direct on-map customer adding!)
  map.on('click', handleMapClick);
}

function setMapTileLayer(layerKey = 'osm') {
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }

  const url = TILE_LAYERS['osm'];
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';

  currentTileLayer = L.tileLayer(url, {
    attribution,
    maxZoom: 19,
    bounds: INDIA_BOUNDS
  }).addTo(map);
}

function fitIndiaMap() {
  const filtered = getFilteredCustomers();
  const validCoords = filtered
    .filter(c => typeof c.lat === 'number' && typeof c.lng === 'number')
    .map(c => [c.lat, c.lng]);

  if (validCoords.length > 0) {
    const bounds = L.latLngBounds(validCoords);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  } else {
    map.fitBounds(INDIA_BOUNDS, { padding: [20, 20] });
  }
}

function updateMapMarkers() {
  if (!markerClusterGroup) return;

  markerClusterGroup.clearLayers();
  customerMarkersMap.clear();

  const filtered = getFilteredCustomers();

  filtered.forEach(customer => {
    if (typeof customer.lat !== 'number' || typeof customer.lng !== 'number') return;

    const initials = getInitials(customer.name);
    const customIcon = L.divIcon({
      className: 'custom-pin-container',
      html: `
        <div class="custom-pin-wrap" title="${escapeHtml(customer.name)} (${escapeHtml(customer.location)})">
          <div class="custom-pin-pulse"></div>
          <div class="custom-pin-inner">${initials}</div>
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -17]
    });

    const marker = L.marker([customer.lat, customer.lng], {
      icon: customIcon,
      draggable: true
    });

    // Tooltip on Hover
    marker.bindTooltip(`<strong>${escapeHtml(customer.name)}</strong><br><span style="font-size:0.75rem;">${escapeHtml(customer.location)}</span>`, {
      direction: 'top',
      offset: [0, -18],
      opacity: 0.95
    });

    // Marker Drag to Adjust Coordinates
    marker.on('dragend', (e) => {
      const newPos = e.target.getLatLng();
      if (INDIA_BOUNDS.contains(newPos)) {
        customer.lat = parseFloat(newPos.lat.toFixed(5));
        customer.lng = parseFloat(newPos.lng.toFixed(5));
        saveCustomersToStorage();
        renderCustomerCards();
        showToast(`Updated pin for "${customer.name}"`, 'info');
      } else {
        marker.setLatLng([customer.lat, customer.lng]);
        showToast('Marker must stay within India map bounds', 'error');
      }
    });

    // Custom Popup
    const cleanPhone = customer.cell.replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodeURIComponent('Hello ' + customer.name + ',')}`;

    const popupHtml = `
      <div class="popup-box-inner">
        <div class="popup-headline-row">
          <div>
            <div class="popup-title-text">${escapeHtml(customer.name)}</div>
            <span class="popup-tag-sr">SR #${customer.sr || customer.id}</span>
          </div>
        </div>

        <div class="popup-info-rows">
          <div class="popup-info-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span><strong>${escapeHtml(customer.cell)}</strong></span>
          </div>
          <div class="popup-info-item">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${escapeHtml(customer.location)}</span>
          </div>
        </div>

        <div class="popup-actions-bar">
          <a href="tel:${cleanPhone}" class="btn-card-cta" title="Direct Phone Call">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call
          </a>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn-card-cta wa-cta" title="WhatsApp Message">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
            WhatsApp
          </a>
          <button type="button" class="btn-card-cta" onclick="window.editCustomerById(${customer.id})">
            Edit
          </button>
        </div>
      </div>
    `;

    marker.bindPopup(popupHtml);
    markerClusterGroup.addLayer(marker);
    customerMarkersMap.set(customer.id, marker);
  });
}

function flyToCustomer(id) {
  const customer = customers.find(c => c.id === id);
  if (!customer || typeof customer.lat !== 'number') return;

  // Highlight card
  document.querySelectorAll('.customer-card-item').forEach(card => {
    card.classList.toggle('selected-card', parseInt(card.getAttribute('data-id'), 10) === id);
  });

  if (window.innerWidth <= 900) {
    document.getElementById('sidebar').classList.remove('open');
  }

  map.flyTo([customer.lat, customer.lng], 12, { duration: 1 });

  setTimeout(() => {
    const marker = customerMarkersMap.get(id);
    if (marker) {
      if (markerClusterGroup) {
        markerClusterGroup.zoomToShowLayer(marker, () => {
          marker.openPopup();
        });
      } else {
        marker.openPopup();
      }
    }
  }, 1100);
}

window.flyToCustomer = flyToCustomer;

// =============================================================================
// 5. EASY INTERACTIVE ON-MAP CUSTOMER ADDING & REVERSE GEOCODING
// =============================================================================
/**
 * Reverse-geocodes a clicked Lat/Lng to an Indian Place Name
 * 1. Finds nearest city in Indian Gazetteer
 * 2. Fallback to OpenStreetMap Reverse Geocode
 */
async function reverseGeocode(lat, lng) {
  const cacheKey = `rev_${lat.toFixed(3)}_${lng.toFixed(3)}`;
  if (geoCache[cacheKey]) return geoCache[cacheKey];

  // 1. Fast Euclidean distance check against offline gazetteer
  let nearestCity = null;
  let minDistance = Infinity;

  for (const item of Object.values(INDIAN_GAZETTEER)) {
    const dist = Math.hypot(lat - item.lat, lng - item.lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearestCity = item;
    }
  }

  // If within ~0.8 degrees (~85km), use the known Indian city/district
  if (minDistance < 0.8 && nearestCity) {
    const result = {
      placeName: `${nearestCity.name}, ${nearestCity.state}`,
      state: nearestCity.state
    };
    geoCache[cacheKey] = result;
    saveGeoCache();
    return result;
  }

  // 2. Live OSM Reverse Geocode
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&countrycodes=in`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
    if (res.ok) {
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        const place = addr.city || addr.town || addr.village || addr.suburb || addr.county || addr.state_district || 'Location';
        const state = addr.state || (nearestCity ? nearestCity.state : 'India');
        const result = {
          placeName: `${place}, ${state}`,
          state: state
        };
        geoCache[cacheKey] = result;
        saveGeoCache();
        return result;
      }
    }
  } catch (err) {
    console.warn('Reverse geocode note:', err);
  }

  // Fallback to nearest city if available
  if (nearestCity) {
    return {
      placeName: `${nearestCity.name}, ${nearestCity.state}`,
      state: nearestCity.state
    };
  }

  return {
    placeName: 'India',
    state: 'India'
  };
}

/**
 * Handles clicks anywhere on India's map
 */
async function handleMapClick(e) {
  // Ignore clicks outside India boundaries
  if (!INDIA_BOUNDS.contains(e.latlng)) {
    showToast('Please click within the boundaries of India', 'warning');
    return;
  }

  const lat = parseFloat(e.latlng.lat.toFixed(5));
  const lng = parseFloat(e.latlng.lng.toFixed(5));

  // Mode A: Clicked while in "Select on Map" from sidebar form
  if (isPickOnMapMode) {
    showToast('Locating place name...', 'info');
    const placeInfo = await reverseGeocode(lat, lng);
    
    document.getElementById('formLocation').value = placeInfo.placeName;
    document.getElementById('formLat').value = lat;
    document.getElementById('formLng').value = lng;
    
    showStatusMsg(`✓ Selected: ${placeInfo.placeName}`, 'success');
    togglePickMode(false);
    switchTab('tab-insert');
    return;
  }

  // Mode B: Normal direct click on map -> Open friendly "Add Customer Here" popup!
  const placeInfo = await reverseGeocode(lat, lng);

  const popupContent = `
    <div class="quick-add-popup-box">
      <div class="quick-add-header">
        <span class="quick-add-pin-ico">📍</span>
        <div class="quick-add-place-name">${escapeHtml(placeInfo.placeName)}</div>
      </div>
      <p class="quick-add-subtext">Add customer at this location:</p>
      <div class="quick-add-fields">
        <input type="text" id="quickCustName" class="quick-add-input" placeholder="Customer Name *" autofocus />
        <input type="tel" id="quickCustCell" class="quick-add-input" placeholder="Mobile Number *" />
      </div>
      <button type="button" class="btn-quick-add-save" onclick="window.saveCustomerFromMapPopup(${lat}, ${lng}, '${escapeHtml(placeInfo.placeName)}', '${escapeHtml(placeInfo.state)}')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/></svg>
        Save Customer Here
      </button>
    </div>
  `;

  activeMapAddPopup = L.popup({
    offset: [0, -10],
    closeButton: true,
    autoClose: true
  })
  .setLatLng([lat, lng])
  .setContent(popupContent)
  .openOn(map);

  // Focus the Name field automatically
  setTimeout(() => {
    const input = document.getElementById('quickCustName');
    if (input) input.focus();
  }, 100);
}

// Global handler for saving directly from map click popup
window.saveCustomerFromMapPopup = function(lat, lng, locationName, stateName) {
  const nameInput = document.getElementById('quickCustName');
  const cellInput = document.getElementById('quickCustCell');

  const name = nameInput ? nameInput.value.trim() : '';
  const cell = cellInput ? cellInput.value.trim() : '';

  if (!name || !cell) {
    showToast('Please enter both Name and Mobile number', 'error');
    return;
  }

  const valRes = cleanAndValidateMobile(cell);
  if (!valRes.valid) {
    showToast(valRes.error, 'error');
    if (cellInput) cellInput.focus();
    return;
  }

  const validCell = valRes.phone;
  const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id || 0)) + 1 : 1;
  const newSr = customers.length + 1;

  const newCustomer = {
    id: newId,
    sr: newSr,
    name: name,
    cell: validCell,
    location: locationName,
    state: stateName || 'India',
    lat: lat,
    lng: lng
  };

  customers.push(newCustomer);
  saveCustomersToStorage();
  renderApp();

  if (activeMapAddPopup) {
    map.closePopup(activeMapAddPopup);
    activeMapAddPopup = null;
  }

  showToast(`Added "${name}" at ${locationName}! Saved in Local Storage.`, 'success');
  flyToCustomer(newId);
};

// =============================================================================
// 6. FORWARD GEOCODING ENGINE (FOR TYPED LOCATIONS)
// =============================================================================
async function geocodeLocation(rawQuery) {
  if (!rawQuery || typeof rawQuery !== 'string') return null;

  const query = rawQuery.trim().toLowerCase();

  // Check cache
  if (geoCache[query]) return geoCache[query];

  // Clean and normalize
  let clean = query.replace(/-/g, ' ').replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
  clean = clean
    .replace(/\brajastan\b/g, 'rajasthan')
    .replace(/\bgujrat\b/g, 'gujarat')
    .replace(/\bbarmar\b/g, 'barmer')
    .replace(/\blakhesher\b/g, 'lakhasar')
    .replace(/\blikhmisar\b/g, 'lakhasar')
    .replace(/\bbhimgunda\b/g, 'bhimguda')
    .replace(/\bdwaraka\b/g, 'dwarka');

  // Match against Indian Gazetteer
  const words = clean.split(' ');
  for (const word of words) {
    if (INDIAN_GAZETTEER[word]) {
      const match = INDIAN_GAZETTEER[word];
      geoCache[query] = {
        lat: match.lat,
        lng: match.lng,
        state: match.state,
        displayName: `${match.name}, ${match.state}`
      };
      saveGeoCache();
      return geoCache[query];
    }
  }

  // Detect State
  let detectedState = 'India';
  for (const [alias, stateName] of Object.entries(STATE_ALIASES)) {
    if (clean.includes(alias)) {
      detectedState = stateName;
      break;
    }
  }

  // Live OpenStreetMap Geocoding restricted strictly to India
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(clean + ', India')}&countrycodes=in&limit=1`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });

    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const item = data[0];
        const lat = parseFloat(parseFloat(item.lat).toFixed(5));
        const lng = parseFloat(parseFloat(item.lon).toFixed(5));

        if (lat >= INDIA_SOUTH_WEST[0] && lat <= INDIA_NORTH_EAST[0] &&
            lng >= INDIA_SOUTH_WEST[1] && lng <= INDIA_NORTH_EAST[1]) {
          const result = {
            lat,
            lng,
            state: detectedState !== 'India' ? detectedState : extractState(item.display_name),
            displayName: item.display_name
          };
          geoCache[query] = result;
          saveGeoCache();
          return result;
        }
      }
    }
  } catch (err) {
    console.warn('Geocoding notice:', err);
  }

  return {
    lat: 23.5,
    lng: 78.5,
    state: detectedState,
    displayName: rawQuery
  };
}

function extractState(displayName) {
  if (!displayName) return 'India';
  for (const state of Object.values(STATE_ALIASES)) {
    if (displayName.toLowerCase().includes(state.toLowerCase())) return state;
  }
  return 'India';
}

// =============================================================================
// 7. UI RENDERING: SIDEBAR & DIRECTORY
// =============================================================================
function renderApp() {
  updateKPIs();
  renderStateFilterPills();
  renderCustomerCards();
  updateMapMarkers();
}

function updateKPIs() {
  const total = customers.length;
  const statesSet = new Set(customers.map(c => c.state).filter(Boolean));
  const mappedCount = customers.filter(c => typeof c.lat === 'number' && typeof c.lng === 'number').length;
  const rate = total > 0 ? Math.round((mappedCount / total) * 100) : 0;

  document.getElementById('kpiTotalCustomers').textContent = total;
  document.getElementById('kpiTotalStates').textContent = statesSet.size;
  document.getElementById('kpiMappedRate').textContent = total > 0 ? `${rate}%` : '0%';

  const badgeCount = document.getElementById('mapBadgeCount');
  if (badgeCount) {
    badgeCount.textContent = `${mappedCount} Pin${mappedCount === 1 ? '' : 's'}`;
  }
}

function renderStateFilterPills() {
  const container = document.getElementById('stateFilterPills');
  if (!container) return;

  const stateCounts = {};
  customers.forEach(c => {
    const st = c.state || 'Other';
    stateCounts[st] = (stateCounts[st] || 0) + 1;
  });

  const sortedStates = Object.keys(stateCounts).sort();

  let html = `<button class="filter-chip-btn ${activeStateFilter === 'ALL' ? 'active' : ''}" data-state="ALL">All (${customers.length})</button>`;
  sortedStates.forEach(st => {
    const activeClass = activeStateFilter === st ? 'active' : '';
    html += `<button class="filter-chip-btn ${activeClass}" data-state="${escapeHtml(st)}">${escapeHtml(st)} (${stateCounts[st]})</button>`;
  });

  container.innerHTML = html;

  container.querySelectorAll('.filter-chip-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeStateFilter = btn.getAttribute('data-state');
      renderStateFilterPills();
      renderCustomerCards();
      updateMapMarkers();
      fitIndiaMap();
    });
  });
}

function getFilteredCustomers() {
  return customers.filter(c => {
    if (activeStateFilter !== 'ALL' && c.state !== activeStateFilter) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = c.name && c.name.toLowerCase().includes(q);
      const matchCell = c.cell && c.cell.toLowerCase().includes(q);
      const matchLoc = c.location && c.location.toLowerCase().includes(q);
      const matchState = c.state && c.state.toLowerCase().includes(q);
      if (!matchName && !matchCell && !matchLoc && !matchState) return false;
    }

    return true;
  });
}

function renderCustomerCards() {
  const container = document.getElementById('customerCardsContainer');
  const countLabel = document.getElementById('filteredCountLabel');
  if (!container) return;

  const filtered = getFilteredCustomers();
  countLabel.textContent = `Showing ${filtered.length} of ${customers.length} customers`;

  // Empty state when user has 0 customers
  if (customers.length === 0) {
    container.innerHTML = `
      <div class="empty-directory-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <h4>No Customers Added Yet</h4>
        <p>Click anywhere on India map, enter details via form, or sync an Excel sheet.</p>
        <div class="empty-state-actions">
          <button class="empty-state-btn-primary" onclick="window.switchTab('tab-insert')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            + Add Customer
          </button>
          <button class="empty-state-btn-secondary" onclick="window.switchTab('tab-excel')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Upload Excel File
          </button>
          <button class="empty-state-btn-secondary" onclick="window.switchTab('tab-guide')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
            View User Guide
          </button>
          <button class="empty-state-btn-secondary" onclick="window.loadSampleData()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            Load 6 Sample Rows
          </button>
        </div>
      </div>
    `;
    return;
  }

  // Filtered search empty state
  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding: 2rem 1rem; color:var(--cc-text-muted); font-size:0.82rem;">
        No customers matching "${escapeHtml(searchQuery)}".
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach(c => {
    const cleanPhone = c.cell.replace(/\D/g, '');
    const initials = getInitials(c.name);
    const waUrl = `https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}?text=${encodeURIComponent('Hello ' + c.name + ',')}`;

    html += `
      <div class="customer-card-item" data-id="${c.id}" onclick="window.flyToCustomer(${c.id})">
        <div class="card-top-line">
          <div class="card-profile">
            <div class="card-avatar-pill">${initials}</div>
            <span class="card-full-name">${escapeHtml(c.name)}</span>
          </div>
          <span class="card-sr-tag">#${c.sr || c.id}</span>
        </div>

        <div class="card-phone-line">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span>${escapeHtml(c.cell)}</span>
          <button class="copy-phone-btn" title="Copy cell number" onclick="event.stopPropagation(); window.copyToClipboard('${escapeHtml(c.cell)}')">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>

        <div class="card-loc-pill">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${escapeHtml(c.location)}</span>
        </div>

        <div class="card-action-ribbon" onclick="event.stopPropagation();">
          <a href="tel:${cleanPhone}" class="btn-card-cta" title="Call Customer">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call
          </a>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn-card-cta wa-cta" title="Chat on WhatsApp">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
            WhatsApp
          </a>
          <button type="button" class="btn-card-tool" title="Edit Customer" onclick="window.editCustomerById(${c.id})">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
          </button>
          <button type="button" class="btn-card-tool delete-tool" title="Delete Customer" onclick="window.deleteCustomerById(${c.id})">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${text}`, 'info');
  }).catch(() => {
    showToast(`Cell: ${text}`, 'info');
  });
};

// =============================================================================
// 8. FORM HANDLERS (NO LAT/LNG REQUIRED FROM USER!)
// =============================================================================
function initFormHandlers() {
  const form = document.getElementById('customerForm');
  const geocodeBtn = document.getElementById('geocodePreviewBtn');
  const pickToggleBtn = document.getElementById('pickOnMapToggleBtn');
  const cancelPickBtn = document.getElementById('cancelPickModeBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');

  // Quick suggestion chips
  document.querySelectorAll('.chip-suggestion').forEach(chip => {
    chip.addEventListener('click', async () => {
      const loc = chip.getAttribute('data-loc');
      document.getElementById('formLocation').value = loc;
      showStatusMsg('Finding place...', 'loading');
      const geo = await geocodeLocation(loc);
      if (geo) {
        document.getElementById('formLat').value = geo.lat;
        document.getElementById('formLng').value = geo.lng;
        showStatusMsg(`✓ Located: ${geo.displayName}`, 'success');
      }
    });
  });

  if (geocodeBtn) {
    geocodeBtn.addEventListener('click', async () => {
      const val = document.getElementById('formLocation').value.trim();
      if (!val) {
        showStatusMsg('Enter a city, town or district', 'warning');
        return;
      }
      showStatusMsg('Locating on map...', 'loading');
      const geo = await geocodeLocation(val);
      if (geo) {
        document.getElementById('formLat').value = geo.lat;
        document.getElementById('formLng').value = geo.lng;
        showStatusMsg(`✓ Found: ${geo.displayName}`, 'success');
      } else {
        showStatusMsg('Place not found. Try another spelling or use "Select on Map".', 'warning');
      }
    });
  }

  if (pickToggleBtn) {
    pickToggleBtn.addEventListener('click', () => {
      togglePickMode(true);
    });
  }

  if (cancelPickBtn) {
    cancelPickBtn.addEventListener('click', () => {
      togglePickMode(false);
    });
  }

  // Real-time 10-digit mobile number validation listener
  const formCell = document.getElementById('formCell');
  const phoneTag = document.getElementById('phoneStatusTag');
  if (formCell && phoneTag) {
    formCell.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length > 10) val = val.substring(0, 10);
      e.target.value = val;

      if (val.length === 0) {
        phoneTag.textContent = '10 digits';
        phoneTag.className = 'phone-status-tag';
      } else if (val.length < 10) {
        phoneTag.textContent = `${val.length}/10 digits`;
        phoneTag.className = 'phone-status-tag warning';
      } else {
        if (/^[6-9]/.test(val)) {
          phoneTag.textContent = '✓ Valid 10-digit';
          phoneTag.className = 'phone-status-tag valid';
        } else {
          phoneTag.textContent = 'Start with 6-9';
          phoneTag.className = 'phone-status-tag error';
        }
      }
    });
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener('click', () => {
      resetCustomerForm();
      switchTab('tab-list');
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const editId = document.getElementById('formEditId').value;
      const name = document.getElementById('formName').value.trim();
      const cell = document.getElementById('formCell').value.trim();
      const location = document.getElementById('formLocation').value.trim();
      let lat = parseFloat(document.getElementById('formLat').value);
      let lng = parseFloat(document.getElementById('formLng').value);

      if (!name || !cell || !location) {
        showToast('Please fill all required fields', 'error');
        return;
      }

      // 10-Digit Mobile validation check
      const valRes = cleanAndValidateMobile(cell);
      if (!valRes.valid) {
        showToast(valRes.error, 'error');
        document.getElementById('formCell').focus();
        return;
      }
      const validCell = valRes.phone;

      let detectedState = 'India';
      if (isNaN(lat) || isNaN(lng)) {
        showStatusMsg('Finding pin...', 'loading');
        const geo = await geocodeLocation(location);
        lat = geo ? geo.lat : 23.5;
        lng = geo ? geo.lng : 78.5;
        detectedState = geo ? geo.state : 'India';
      } else {
        const geo = await geocodeLocation(location);
        detectedState = geo ? geo.state : 'India';
      }

      if (editId) {
        const idNum = parseInt(editId, 10);
        const index = customers.findIndex(c => c.id === idNum);
        if (index !== -1) {
          customers[index].name = name;
          customers[index].cell = validCell;
          customers[index].location = location;
          customers[index].state = detectedState;
          customers[index].lat = lat;
          customers[index].lng = lng;
          showToast(`Updated "${name}" in Local Storage`, 'success');
        }
      } else {
        const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id || 0)) + 1 : 1;
        const newSr = customers.length + 1;
        customers.push({
          id: newId,
          sr: newSr,
          name,
          cell: validCell,
          location,
          state: detectedState,
          lat,
          lng
        });
        showToast(`Saved "${name}" to Local Storage!`, 'success');
      }

      saveCustomersToStorage();
      resetCustomerForm();
      renderApp();
      togglePickMode(false);
      switchTab('tab-list');

      if (editId) {
        flyToCustomer(parseInt(editId, 10));
      } else if (customers.length > 0) {
        flyToCustomer(customers[customers.length - 1].id);
      }
    });
  }
}

function showStatusMsg(msg, type) {
  const el = document.getElementById('geocodeStatusMsg');
  if (!el) return;
  el.textContent = msg;
  el.className = `location-status-badge ${type}`;
}

function togglePickMode(active) {
  isPickOnMapMode = active;
  const banner = document.getElementById('mapPickBanner');
  const mapElem = document.getElementById('map');

  if (active) {
    if (banner) banner.style.display = 'flex';
    if (mapElem) mapElem.style.cursor = 'crosshair';
    showToast('Click anywhere on India map to select location', 'info');
  } else {
    if (banner) banner.style.display = 'none';
    if (mapElem) mapElem.style.cursor = '';
  }
}

function resetCustomerForm() {
  document.getElementById('formEditId').value = '';
  document.getElementById('formName').value = '';
  document.getElementById('formCell').value = '';
  document.getElementById('formLocation').value = '';
  document.getElementById('formLat').value = '';
  document.getElementById('formLng').value = '';
  document.getElementById('saveBtnText').textContent = 'Save to Local Storage';
  document.getElementById('cancelEditBtn').style.display = 'none';
  showStatusMsg('', '');

  const phoneTag = document.getElementById('phoneStatusTag');
  if (phoneTag) {
    phoneTag.textContent = '10 digits';
    phoneTag.className = 'phone-status-tag';
  }
}

window.editCustomerById = function(id) {
  const customer = customers.find(c => c.id === id);
  if (!customer) return;

  document.getElementById('formEditId').value = customer.id;
  document.getElementById('formName').value = customer.name;
  document.getElementById('formCell').value = customer.cell;
  document.getElementById('formLocation').value = customer.location;
  document.getElementById('formLat').value = customer.lat || '';
  document.getElementById('formLng').value = customer.lng || '';
  document.getElementById('saveBtnText').textContent = 'Update in Local Storage';
  document.getElementById('cancelEditBtn').style.display = 'inline-block';
  showStatusMsg(`Editing: ${customer.name}`, 'info');

  switchTab('tab-insert');
  document.getElementById('sidebar').classList.add('open');
};

window.deleteCustomerById = function(id) {
  const customer = customers.find(c => c.id === id);
  if (!customer) return;

  if (confirm(`Remove customer "${customer.name}" from local storage?`)) {
    customers = customers.filter(c => c.id !== id);
    saveCustomersToStorage();
    renderApp();
    showToast(`Removed "${customer.name}"`, 'info');
  }
};

// =============================================================================
// 9. EXCEL IMPORT & EXPORT (SheetJS)
// =============================================================================
function initExcelHandlers() {
  const dropzone = document.getElementById('excelDropzone');
  const fileInput = document.getElementById('excelFileInput');
  const downloadSampleBtn = document.getElementById('downloadSampleExcelBtn');
  const exportBtn = document.getElementById('exportCurrentExcelBtn');
  const resetBtn = document.getElementById('resetSampleDataBtn');
  const clearBtn = document.getElementById('clearAllDataBtn');

  if (dropzone && fileInput) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleExcelFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        handleExcelFile(e.target.files[0]);
        fileInput.value = '';
      }
    });
  }

  const guideDownloadBtn = document.getElementById('guideDownloadTemplateBtn');
  const guideLoadBtn = document.getElementById('guideLoadSampleBtn');
  const guideClearBtn = document.getElementById('guideClearAllBtn');

  if (downloadSampleBtn) downloadSampleBtn.addEventListener('click', downloadSampleExcel);
  if (guideDownloadBtn) guideDownloadBtn.addEventListener('click', downloadSampleExcel);
  if (exportBtn) exportBtn.addEventListener('click', exportCurrentToExcel);

  if (resetBtn) resetBtn.addEventListener('click', loadSampleCustomers);
  if (guideLoadBtn) guideLoadBtn.addEventListener('click', loadSampleCustomers);

  if (clearBtn) clearBtn.addEventListener('click', clearAllCustomers);
  if (guideClearBtn) guideClearBtn.addEventListener('click', clearAllCustomers);
}

function loadSampleCustomers() {
  customers = JSON.parse(JSON.stringify(SAMPLE_CUSTOMERS));
  saveCustomersToStorage();
  renderApp();
  fitIndiaMap();
  showToast('Loaded 6 sample customer records!', 'success');
}

function clearAllCustomers() {
  if (confirm('Are you sure you want to clear ALL customers from local storage? This cannot be undone.')) {
    customers = [];
    saveCustomersToStorage();
    renderApp();
    fitIndiaMap();
    showToast('All customer data cleared.', 'info');
  }
}

function handleExcelFile(file) {
  const feedback = document.getElementById('uploadFeedback');
  feedback.style.display = 'block';
  feedback.className = 'upload-feedback-box';
  feedback.textContent = `Reading ${file.name}...`;

  const reader = new FileReader();

  reader.onload = async (e) => {
    try {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const rows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

      if (!rows || rows.length === 0) {
        feedback.className = 'upload-feedback-box error';
        feedback.textContent = 'Uploaded file contains no data rows!';
        return;
      }

      feedback.textContent = `Processing ${rows.length} rows and mapping locations...`;

      const keys = Object.keys(rows[0]);
      const nameKey = keys.find(k => /name|customer|client/i.test(k)) || keys[1] || 'Name';
      const cellKey = keys.find(k => /cell|mobile|phone|contact|tel/i.test(k)) || keys[2] || 'Cell no';
      const locKey = keys.find(k => /location|place|city|address|map/i.test(k)) || keys[3] || 'map location';
      const srKey = keys.find(k => /sr|id|no/i.test(k)) || keys[0] || 'SR no.';

      let newCount = 0;
      let startId = customers.length > 0 ? Math.max(...customers.map(c => c.id || 0)) + 1 : 1;

      for (const row of rows) {
        const nameVal = String(row[nameKey] || '').trim();
        const cellVal = String(row[cellKey] || '').trim();
        const locVal = String(row[locKey] || '').trim();
        const srVal = row[srKey] || (startId + newCount);

        if (!nameVal && !cellVal && !locVal) continue;

        const geo = await geocodeLocation(locVal || 'India');
        const lat = geo ? geo.lat : 23.5;
        const lng = geo ? geo.lng : 78.5;
        const state = geo ? geo.state : 'India';

        const cleanedCellObj = cleanAndValidateMobile(cellVal);
        const finalCell = cleanedCellObj.valid ? cleanedCellObj.phone : (cleanedCellObj.phone || cellVal || 'N/A');

        customers.push({
          id: startId + newCount,
          sr: srVal,
          name: nameVal || `Customer ${startId + newCount}`,
          cell: finalCell,
          location: locVal || 'India',
          state: state,
          lat: lat,
          lng: lng
        });

        newCount++;
      }

      saveCustomersToStorage();
      renderApp();
      fitIndiaMap();

      feedback.className = 'upload-feedback-box success';
      feedback.textContent = `✓ Successfully imported and mapped ${newCount} customer records!`;
      showToast(`Imported ${newCount} customers!`, 'success');
      switchTab('tab-list');
    } catch (err) {
      console.error('Excel parse error:', err);
      feedback.className = 'upload-feedback-box error';
      feedback.textContent = `Error reading Excel file: ${err.message}`;
    }
  };

  reader.onerror = () => {
    feedback.className = 'upload-feedback-box error';
    feedback.textContent = 'Could not read file from disk.';
  };

  reader.readAsArrayBuffer(file);
}

function downloadSampleExcel() {
  const sampleData = [
    { "SR no.": 1, "Name": "Narayan singh", "Cell no": "7568130232", "map location": "Barmar-Rajastan" },
    { "SR no.": 2, "Name": "Narendra singh", "Cell no": "7073851200", "map location": "Lakhesher -Rajastan" },
    { "SR no.": 3, "Name": "rawal singh", "Cell no": "8949935002", "map location": "Lakhesher -Rajastan" },
    { "SR no.": 4, "Name": "Mahendra Singh", "Cell no": "8637608282", "map location": "Barmar rajastan" },
    { "SR no.": 5, "Name": "Sanjay Kumar", "Cell no": "9303925322", "map location": "Bhimgunda gujrat" },
    { "SR no.": 6, "Name": "Dinesh kumar", "Cell no": "8097893948", "map location": "Dwaraka gujrat" }
  ];

  const ws = XLSX.utils.json_to_sheet(sampleData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Customers");
  XLSX.writeFile(wb, "India_Customer_Sample_Data.xlsx");
  showToast('Downloaded sample Excel template', 'success');
}

function exportCurrentToExcel() {
  if (customers.length === 0) {
    showToast('No customer records to export', 'warning');
    return;
  }

  const exportData = customers.map((c, i) => ({
    "SR no.": c.sr || (i + 1),
    "Name": c.name,
    "Cell no": c.cell,
    "map location": c.location,
    "State": c.state,
    "Latitude": c.lat,
    "Longitude": c.lng
  }));

  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "StoredCustomers");
  XLSX.writeFile(wb, "India_Customers_LocalStorage_Export.xlsx");
  showToast(`Exported ${customers.length} records to Excel!`, 'success');
}

// =============================================================================
// 10. EVENT LISTENERS
// =============================================================================
function initEventListeners() {
  // Tab Switching
  const tabPills = document.querySelectorAll('.tab-pill');
  tabPills.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Theme Toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  // Desktop Collapse / Expand Sidebar
  const appLayout = document.getElementById('appLayout');
  const collapseBtn = document.getElementById('collapseSidebarBtn');
  const openSidebarBtn = document.getElementById('openSidebarBtn');
  const closeSidebarBtn = document.getElementById('closeSidebarBtn');
  const sidebar = document.getElementById('sidebar');

  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      appLayout.classList.add('sidebar-collapsed');
      setTimeout(() => map.invalidateSize(), 260);
    });
  }

  if (openSidebarBtn) {
    openSidebarBtn.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.toggle('open');
      } else {
        appLayout.classList.remove('sidebar-collapsed');
      }
      setTimeout(() => map.invalidateSize(), 260);
    });
  }

  if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener('click', () => {
      sidebar.classList.remove('open');
      setTimeout(() => map.invalidateSize(), 260);
    });
  }

  // Tile Layer Dropdown
  const tileSelect = document.getElementById('tileLayerSelect');
  if (tileSelect) {
    tileSelect.addEventListener('change', (e) => setMapTileLayer(e.target.value));
  }

  // Fit Bounds
  const fitBtn = document.getElementById('fitBoundsBtn');
  const fitAllPinsBtn = document.getElementById('fitAllPinsBtn');
  if (fitBtn) fitBtn.addEventListener('click', fitIndiaMap);
  if (fitAllPinsBtn) fitAllPinsBtn.addEventListener('click', fitIndiaMap);

  // Live Search
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
      renderCustomerCards();
      updateMapMarkers();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.style.display = 'none';
      renderCustomerCards();
      updateMapMarkers();
    });
  }

  initFormHandlers();
  initExcelHandlers();
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === tabId);
  });
}

function toggleTheme() {
  const isLight = document.body.classList.contains('theme-light');
  if (isLight) {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
    localStorage.setItem(THEME_KEY, 'dark');
  } else {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-light');
    localStorage.setItem(THEME_KEY, 'light');
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark') {
    document.body.classList.remove('theme-light');
    document.body.classList.add('theme-dark');
  }
}

// =============================================================================
// 11. UTILITIES & 10-DIGIT MOBILE VALIDATION
// =============================================================================
function cleanAndValidateMobile(input) {
  if (!input) return { valid: false, phone: '', error: 'Mobile number is required' };

  let digits = String(input).replace(/\D/g, '');

  // Strip +91 country code or leading 0 if pasted
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.substring(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.substring(1);
  }

  // Exact 10 digits check
  if (digits.length !== 10) {
    return {
      valid: false,
      phone: digits,
      error: `Mobile number must be exactly 10 digits (entered: ${digits.length})`
    };
  }

  // Indian mobile numbering series (starts with 6, 7, 8, or 9)
  if (!/^[6-9]/.test(digits)) {
    return {
      valid: false,
      phone: digits,
      error: 'Valid Indian mobile number must start with 6, 7, 8, or 9'
    };
  }

  return { valid: true, phone: digits, error: null };
}

function getInitials(name) {
  if (!name) return 'C';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

// Global Window Hooks for In-App and On-Click actions
window.switchTab = switchTab;
window.loadSampleData = loadSampleCustomers;
window.clearAllCustomers = clearAllCustomers;
window.downloadExcelTemplate = downloadSampleExcel;

