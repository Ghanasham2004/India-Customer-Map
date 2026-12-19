(() => {
  'use strict';

  const STORAGE_KEY = 'official_codecrafters_customers_v1';
  const THEME_KEY = 'bharatviz_theme_v5';
  const GEO_CACHE_KEY = 'bharatviz_geocache_v5';

  const INDIA_SW = [6.0, 68.0];
  const INDIA_NE = [37.5, 97.5];
  const INDIA_BOUNDS = L.latLngBounds(INDIA_SW, INDIA_NE);
  const INDIA_CENTER = [22.8, 79.5];
  const OSM_TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors';

  const SAMPLE_CUSTOMERS = [
    { id: 1, sr: 1, name: 'Narayan Singh', cell: '7568130232', location: 'Barmer, Rajasthan', state: 'Rajasthan', lat: 25.7521, lng: 71.3967 },
    { id: 2, sr: 2, name: 'Narendra Singh', cell: '7073851200', location: 'Lakhasar, Rajasthan', state: 'Rajasthan', lat: 28.0984, lng: 73.91 },
    { id: 3, sr: 3, name: 'Rawal Singh', cell: '8949935002', location: 'Lakhasar, Rajasthan', state: 'Rajasthan', lat: 28.115, lng: 73.925 },
    { id: 4, sr: 4, name: 'Mahendra Singh', cell: '8637608282', location: 'Barmer, Rajasthan', state: 'Rajasthan', lat: 25.765, lng: 71.41 },
    { id: 5, sr: 5, name: 'Sanjay Kumar', cell: '9303925322', location: 'Bhimguda, Gujarat', state: 'Gujarat', lat: 22.25, lng: 69.8 },
    { id: 6, sr: 6, name: 'Dinesh Kumar', cell: '8097893948', location: 'Dwarka, Gujarat', state: 'Gujarat', lat: 22.2442, lng: 68.9685 }
  ];

  // Offline lookup for common Indian cities and common spelling variants
  const INDIAN_GAZETTEER = {
    barmer: { name: 'Barmer', lat: 25.7521, lng: 71.3967, state: 'Rajasthan' },
    barmar: { name: 'Barmer', lat: 25.7521, lng: 71.3967, state: 'Rajasthan' },
    lakhesher: { name: 'Lakhasar', lat: 28.0984, lng: 73.91, state: 'Rajasthan' },
    lakhasar: { name: 'Lakhasar', lat: 28.0984, lng: 73.91, state: 'Rajasthan' },
    likhmisar: { name: 'Likhmisar', lat: 28.0984, lng: 73.91, state: 'Rajasthan' },
    jaipur: { name: 'Jaipur', lat: 26.9124, lng: 75.7873, state: 'Rajasthan' },
    jodhpur: { name: 'Jodhpur', lat: 26.2389, lng: 73.0243, state: 'Rajasthan' },
    bikaner: { name: 'Bikaner', lat: 28.0229, lng: 73.3119, state: 'Rajasthan' },
    udaipur: { name: 'Udaipur', lat: 24.5854, lng: 73.7125, state: 'Rajasthan' },
    kota: { name: 'Kota', lat: 25.2138, lng: 75.8648, state: 'Rajasthan' },
    ajmer: { name: 'Ajmer', lat: 26.4499, lng: 74.6399, state: 'Rajasthan' },
    bhilwara: { name: 'Bhilwara', lat: 25.3407, lng: 74.6313, state: 'Rajasthan' },
    alwar: { name: 'Alwar', lat: 27.553, lng: 76.6346, state: 'Rajasthan' },
    sikar: { name: 'Sikar', lat: 27.6094, lng: 75.1399, state: 'Rajasthan' },
    jaisalmer: { name: 'Jaisalmer', lat: 26.9157, lng: 70.9083, state: 'Rajasthan' },
    pali: { name: 'Pali', lat: 25.7711, lng: 73.3234, state: 'Rajasthan' },
    dwarka: { name: 'Dwarka', lat: 22.2442, lng: 68.9685, state: 'Gujarat' },
    dwaraka: { name: 'Dwarka', lat: 22.2442, lng: 68.9685, state: 'Gujarat' },
    bhimgunda: { name: 'Bhimguda', lat: 22.25, lng: 69.8, state: 'Gujarat' },
    bhimguda: { name: 'Bhimguda', lat: 22.25, lng: 69.8, state: 'Gujarat' },
    ahmedabad: { name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, state: 'Gujarat' },
    surat: { name: 'Surat', lat: 21.1702, lng: 72.8311, state: 'Gujarat' },
    vadodara: { name: 'Vadodara', lat: 22.3072, lng: 73.1812, state: 'Gujarat' },
    rajkot: { name: 'Rajkot', lat: 22.3039, lng: 70.8022, state: 'Gujarat' },
    bhavnagar: { name: 'Bhavnagar', lat: 21.7645, lng: 72.1519, state: 'Gujarat' },
    jamnagar: { name: 'Jamnagar', lat: 22.4707, lng: 70.0577, state: 'Gujarat' },
    junagadh: { name: 'Junagadh', lat: 21.5222, lng: 70.4579, state: 'Gujarat' },
    gandhinagar: { name: 'Gandhinagar', lat: 23.2156, lng: 72.6369, state: 'Gujarat' },
    bhuj: { name: 'Bhuj', lat: 23.242, lng: 69.6669, state: 'Gujarat' },
    mumbai: { name: 'Mumbai', lat: 19.076, lng: 72.8777, state: 'Maharashtra' },
    pune: { name: 'Pune', lat: 18.5204, lng: 73.8567, state: 'Maharashtra' },
    nagpur: { name: 'Nagpur', lat: 21.1458, lng: 79.0882, state: 'Maharashtra' },
    nashik: { name: 'Nashik', lat: 19.9975, lng: 73.7898, state: 'Maharashtra' },
    thane: { name: 'Thane', lat: 19.2183, lng: 72.9781, state: 'Maharashtra' },
    aurangabad: { name: 'Aurangabad', lat: 19.8762, lng: 75.3433, state: 'Maharashtra' },
    solapur: { name: 'Solapur', lat: 17.6599, lng: 75.9064, state: 'Maharashtra' },
    kolhapur: { name: 'Kolhapur', lat: 16.705, lng: 74.2433, state: 'Maharashtra' },
    nanded: { name: 'Nanded', lat: 19.1383, lng: 77.321, state: 'Maharashtra' },
    delhi: { name: 'Delhi', lat: 28.6139, lng: 77.209, state: 'Delhi' },
    'new delhi': { name: 'New Delhi', lat: 28.6139, lng: 77.209, state: 'Delhi' },
    bengaluru: { name: 'Bengaluru', lat: 12.9716, lng: 77.5946, state: 'Karnataka' },
    bangalore: { name: 'Bengaluru', lat: 12.9716, lng: 77.5946, state: 'Karnataka' },
    hyderabad: { name: 'Hyderabad', lat: 17.385, lng: 78.4867, state: 'Telangana' },
    chennai: { name: 'Chennai', lat: 13.0827, lng: 80.2707, state: 'Tamil Nadu' },
    kolkata: { name: 'Kolkata', lat: 22.5726, lng: 88.3639, state: 'West Bengal' },
    lucknow: { name: 'Lucknow', lat: 26.8467, lng: 80.9462, state: 'Uttar Pradesh' },
    kanpur: { name: 'Kanpur', lat: 26.4499, lng: 80.3319, state: 'Uttar Pradesh' },
    indore: { name: 'Indore', lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh' },
    bhopal: { name: 'Bhopal', lat: 23.2599, lng: 77.4126, state: 'Madhya Pradesh' },
    patna: { name: 'Patna', lat: 25.5941, lng: 85.1376, state: 'Bihar' },
    chandigarh: { name: 'Chandigarh', lat: 30.7333, lng: 76.7794, state: 'Punjab' },
    kochi: { name: 'Kochi', lat: 9.9312, lng: 76.2673, state: 'Kerala' }
  };

  const STATE_ALIASES = {
    rajastan: 'Rajasthan',
    rajasthan: 'Rajasthan',
    gujrat: 'Gujarat',
    gujarat: 'Gujarat',
    maharashtra: 'Maharashtra',
    mp: 'Madhya Pradesh',
    up: 'Uttar Pradesh',
    delhi: 'Delhi',
    punjab: 'Punjab',
    haryana: 'Haryana',
    karnataka: 'Karnataka',
    'tamil nadu': 'Tamil Nadu',
    kerala: 'Kerala',
    'west bengal': 'West Bengal',
    bihar: 'Bihar',
    assam: 'Assam',
    odisha: 'Odisha',
    telangana: 'Telangana'
  };

  const PHONE_ICON = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  const WA_ICON = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>';
  const PIN_ICON = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>';

  let customers = [];
  let map = null;
  let markerCluster = null;
  const markersById = new Map();
  let activeStateFilter = 'ALL';
  let searchQuery = '';
  let isPickMode = false;
  let pickedState = '';
  let geoCache = {};
  let activeQuickAddPopup = null;

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadGeoCache();
    loadCustomers();
    initMap();
    bindEvents();
    render();
    setTimeout(fitMapToData, 400);
  });

  // Swap this adapter to plug in a REST API, Supabase, Firebase, or IndexedDB backend.
  const storageAdapter = {
    loadCustomers() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        console.error('Failed to read stored customers:', err);
        return [];
      }
    },
    saveCustomers(records) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    },
    loadGeoCache() {
      try {
        const raw = localStorage.getItem(GEO_CACHE_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    },
    saveGeoCache(cache) {
      try {
        localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(cache));
      } catch (err) {
        console.warn('Could not persist geocode cache:', err);
      }
    }
  };

  function loadGeoCache() {
    geoCache = storageAdapter.loadGeoCache();
  }

  function saveGeoCache() {
    storageAdapter.saveGeoCache(geoCache);
  }

  function loadCustomers() {
    customers = storageAdapter.loadCustomers();
    if (!localStorage.getItem(STORAGE_KEY)) saveCustomers();
  }

  function saveCustomers() {
    try {
      storageAdapter.saveCustomers(customers);
    } catch (err) {
      console.error('Failed to save customers:', err);
      showToast('Failed to save to local storage', 'error');
    }
  }

  function initMap() {
    map = L.map('map', {
      center: INDIA_CENTER,
      zoom: 5,
      minZoom: 4.5,
      maxZoom: 18,
      maxBounds: INDIA_BOUNDS,
      maxBoundsViscosity: 1.0,
      zoomControl: false
    });

    L.control.zoom({ position: 'topright' }).addTo(map);
    L.tileLayer(OSM_TILE_URL, {
      attribution: OSM_ATTRIBUTION,
      maxZoom: 19,
      bounds: INDIA_BOUNDS
    }).addTo(map);

    markerCluster = L.markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 40,
      spiderfyOnMaxZoom: true,
      zoomToBoundsOnClick: true,
      iconCreateFunction: (cluster) => L.divIcon({
        html: `<div class="cluster-custom-bubble">${cluster.getChildCount()}</div>`,
        className: '',
        iconSize: L.point(34, 34)
      })
    });

    map.addLayer(markerCluster);
    map.on('click', onMapClick);
  }

  function fitMapToData() {
    const coords = getFilteredCustomers()
      .filter((c) => hasValidCoords(c))
      .map((c) => [c.lat, c.lng]);

    if (coords.length > 0) {
      map.fitBounds(L.latLngBounds(coords), { padding: [40, 40], maxZoom: 13 });
    } else {
      map.fitBounds(INDIA_BOUNDS, { padding: [20, 20] });
    }
  }

  function buildWhatsAppUrl(name, cell) {
    const digits = sanitizeDigits(cell);
    const full = digits.startsWith('91') && digits.length === 12 ? digits : `91${digits}`;
    return `https://wa.me/${full}?text=${encodeURIComponent(`Hello ${name},`)}`;
  }

  function renderMarkers() {
    if (!markerCluster) return;
    markerCluster.clearLayers();
    markersById.clear();

    for (const customer of getFilteredCustomers()) {
      if (!hasValidCoords(customer)) continue;

      const icon = L.divIcon({
        className: 'custom-pin-container',
        html: `
          <div class="custom-pin-wrap" title="${escapeHtml(customer.name)} (${escapeHtml(customer.location)})">
            <div class="custom-pin-pulse"></div>
            <div class="custom-pin-inner">${escapeHtml(getInitials(customer.name))}</div>
          </div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17]
      });

      const marker = L.marker([customer.lat, customer.lng], { icon, draggable: true });
      marker.bindTooltip(
        `<strong>${escapeHtml(customer.name)}</strong><br><span style="font-size:0.75rem;">${escapeHtml(customer.location)}</span>`,
        { direction: 'top', offset: [0, -18], opacity: 0.95 }
      );

      marker.on('dragend', (event) => {
        const nextPos = event.target.getLatLng();
        if (!INDIA_BOUNDS.contains(nextPos)) {
          marker.setLatLng([customer.lat, customer.lng]);
          showToast('Marker must stay within India bounds', 'warning');
          return;
        }
        customer.lat = roundCoord(nextPos.lat);
        customer.lng = roundCoord(nextPos.lng);
        saveCustomers();
        renderCustomerCards();
        showToast(`Updated pin for "${customer.name}"`, 'info');
      });

      const popupEl = buildCustomerPopup(customer);
      marker.bindPopup(popupEl);
      markerCluster.addLayer(marker);
      markersById.set(customer.id, marker);
    }
  }

  function buildCustomerPopup(customer) {
    const cleanPhone = sanitizeDigits(customer.cell);
    const waUrl = buildWhatsAppUrl(customer.name, customer.cell);
    const wrap = document.createElement('div');
    wrap.className = 'popup-box-inner';
    wrap.innerHTML = `
      <div class="popup-headline-row">
        <div>
          <div class="popup-title-text">${escapeHtml(customer.name)}</div>
          <span class="popup-tag-sr">SR #${escapeHtml(customer.sr || customer.id)}</span>
        </div>
      </div>
      <div class="popup-info-rows">
        <div class="popup-info-item">${PHONE_ICON}<span><strong>${escapeHtml(customer.cell)}</strong></span></div>
        <div class="popup-info-item">${PIN_ICON}<span>${escapeHtml(customer.location)}</span></div>
      </div>
      <div class="popup-actions-bar">
        <a href="tel:${encodeURIComponent(cleanPhone)}" class="btn-card-cta" title="Call customer">${PHONE_ICON} Call</a>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-cta wa-cta" title="WhatsApp message">${WA_ICON} WhatsApp</a>
        <button type="button" class="btn-card-cta" data-action="edit">Edit</button>
      </div>`;

    wrap.querySelector('[data-action="edit"]').addEventListener('click', () => editCustomerById(customer.id));
    return wrap;
  }

  function flyToCustomer(id) {
    const customer = customers.find((c) => c.id === id);
    if (!customer || !hasValidCoords(customer)) return;

    document.querySelectorAll('.customer-card-item').forEach((card) => {
      card.classList.toggle('selected-card', Number(card.dataset.id) === id);
    });

    if (window.innerWidth <= 900) {
      document.getElementById('sidebar').classList.remove('open');
    }

    map.flyTo([customer.lat, customer.lng], 12, { duration: 1 });
    setTimeout(() => {
      const marker = markersById.get(id);
      if (!marker) return;
      markerCluster.zoomToShowLayer(marker, () => marker.openPopup());
    }, 1050);
  }

  async function reverseGeocode(lat, lng) {
    const key = `rev_${lat.toFixed(3)}_${lng.toFixed(3)}`;
    if (geoCache[key]) return geoCache[key];

    let nearest = null;
    let minDist = Infinity;
    for (const entry of Object.values(INDIAN_GAZETTEER)) {
      const dist = Math.hypot(lat - entry.lat, lng - entry.lng);
      if (dist < minDist) {
        minDist = dist;
        nearest = entry;
      }
    }

    // Within ~0.8° (~85 km) of a known hub, avoid an extra network round-trip
    if (nearest && minDist < 0.8) {
      const result = { placeName: `${nearest.name}, ${nearest.state}`, state: nearest.state };
      geoCache[key] = result;
      saveGeoCache();
      return result;
    }

    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&countrycodes=in`;
      const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
      if (res.ok) {
        const data = await res.json();
        if (data && data.address) {
          const addr = data.address;
          const place = addr.city || addr.town || addr.village || addr.suburb || addr.county || addr.state_district || 'Location';
          const state = addr.state || (nearest ? nearest.state : 'India');
          const result = { placeName: `${place}, ${state}`, state };
          geoCache[key] = result;
          saveGeoCache();
          return result;
        }
      }
    } catch (err) {
      console.warn('Reverse geocode fallback:', err);
    }

    if (nearest) {
      return { placeName: `${nearest.name}, ${nearest.state}`, state: nearest.state };
    }
    return { placeName: 'India', state: 'India' };
  }

  async function onMapClick(event) {
    if (!INDIA_BOUNDS.contains(event.latlng)) {
      showToast('Please click within the boundaries of India', 'warning');
      return;
    }

    const lat = roundCoord(event.latlng.lat);
    const lng = roundCoord(event.latlng.lng);

    if (isPickMode) {
      showToast('Locating place name...', 'info');
      const place = await reverseGeocode(lat, lng);
      document.getElementById('formLocation').value = place.placeName;
      document.getElementById('formLat').value = lat;
      document.getElementById('formLng').value = lng;
      pickedState = place.state || '';
      showStatusMsg(`Selected: ${place.placeName}`, 'success');
      togglePickMode(false);
      switchTab('tab-insert');
      return;
    }

    const place = await reverseGeocode(lat, lng);
    const content = document.createElement('div');
    content.className = 'quick-add-popup-box';
    content.innerHTML = `
      <div class="quick-add-header">
        <span class="quick-add-pin-ico">📍</span>
        <div class="quick-add-place-name">${escapeHtml(place.placeName)}</div>
      </div>
      <p class="quick-add-subtext">Add customer at this location:</p>
      <div class="quick-add-fields">
        <input type="text" id="quickCustName" class="quick-add-input" placeholder="Customer Name *" autocomplete="name" />
        <input type="tel" id="quickCustCell" class="quick-add-input" placeholder="10-digit Mobile Number *" maxlength="10" autocomplete="tel" />
      </div>
      <button type="button" class="btn-quick-add-save">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/></svg>
        Save Customer Here
      </button>`;

    const nameInput = content.querySelector('#quickCustName');
    const cellInput = content.querySelector('#quickCustCell');
    const saveBtn = content.querySelector('.btn-quick-add-save');

    cellInput.addEventListener('input', () => {
      cellInput.value = sanitizeDigits(cellInput.value).slice(0, 10);
    });

    saveBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      const validation = validateMobile(cellInput.value.trim());
      if (!name) {
        showToast('Please enter a customer name', 'error');
        nameInput.focus();
        return;
      }
      if (!validation.valid) {
        showToast(validation.error, 'error');
        cellInput.focus();
        return;
      }

      const id = nextCustomerId();
      customers.push({
        id,
        sr: customers.length + 1,
        name,
        cell: validation.phone,
        location: place.placeName,
        state: place.state || 'India',
        lat,
        lng
      });
      saveCustomers();
      render();
      if (activeQuickAddPopup) {
        map.closePopup(activeQuickAddPopup);
        activeQuickAddPopup = null;
      }
      showToast(`Added "${name}" at ${place.placeName}`, 'success');
      flyToCustomer(id);
    });

    activeQuickAddPopup = L.popup({ offset: [0, -10], closeButton: true, autoClose: true })
      .setLatLng([lat, lng])
      .setContent(content)
      .openOn(map);

    setTimeout(() => nameInput.focus(), 80);
  }

  async function geocodeLocation(rawQuery) {
    if (!rawQuery || typeof rawQuery !== 'string') return null;
    const key = rawQuery.trim().toLowerCase();
    if (!key) return null;
    if (geoCache[key]) return geoCache[key];

    const normalized = key
      .replace(/[-,]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\brajastan\b/g, 'rajasthan')
      .replace(/\bgujrat\b/g, 'gujarat')
      .replace(/\bbarmar\b/g, 'barmer')
      .replace(/\blakhesher\b/g, 'lakhasar')
      .replace(/\blikhmisar\b/g, 'lakhasar')
      .replace(/\bbhimgunda\b/g, 'bhimguda')
      .replace(/\bdwaraka\b/g, 'dwarka');

    for (const word of normalized.split(' ')) {
      const match = INDIAN_GAZETTEER[word];
      if (match) {
        const result = {
          lat: match.lat,
          lng: match.lng,
          state: match.state,
          displayName: `${match.name}, ${match.state}`
        };
        geoCache[key] = result;
        saveGeoCache();
        return result;
      }
    }

    const detectedState = detectState(normalized);

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(`${normalized}, India`)}&countrycodes=in&limit=1`;
      const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const item = data[0];
          const lat = roundCoord(Number(item.lat));
          const lng = roundCoord(Number(item.lon));
          if (INDIA_BOUNDS.contains([lat, lng])) {
            const result = {
              lat,
              lng,
              state: detectedState !== 'India' ? detectedState : detectState(item.display_name || ''),
              displayName: item.display_name
            };
            geoCache[key] = result;
            saveGeoCache();
            return result;
          }
        }
      }
    } catch (err) {
      console.warn('Forward geocode fallback:', err);
    }

    return { lat: 23.5, lng: 78.5, state: detectedState, displayName: rawQuery };
  }

  function detectState(text) {
    const lower = String(text || '').toLowerCase();
    for (const [alias, canonical] of Object.entries(STATE_ALIASES)) {
      if (lower.includes(alias)) return canonical;
    }
    return 'India';
  }

  function render() {
    updateKpis();
    renderStateFilters();
    renderCustomerCards();
    renderMarkers();
  }

  function updateKpis() {
    const total = customers.length;
    const states = new Set(customers.map((c) => c.state).filter(Boolean));
    const mapped = customers.filter((c) => hasValidCoords(c)).length;
    const rate = total > 0 ? Math.round((mapped / total) * 100) : 0;

    document.getElementById('kpiTotalCustomers').textContent = total;
    document.getElementById('kpiTotalStates').textContent = states.size;
    document.getElementById('kpiMappedRate').textContent = `${rate}%`;

    const badge = document.getElementById('mapBadgeCount');
    if (badge) badge.textContent = `${mapped} Pin${mapped === 1 ? '' : 's'}`;
  }

  function renderStateFilters() {
    const container = document.getElementById('stateFilterPills');
    if (!container) return;

    const counts = {};
    for (const c of customers) {
      const st = c.state || 'Other';
      counts[st] = (counts[st] || 0) + 1;
    }

    const buttons = [
      `<button class="filter-chip-btn ${activeStateFilter === 'ALL' ? 'active' : ''}" data-state="ALL">All (${customers.length})</button>`,
      ...Object.keys(counts).sort().map((state) => (
        `<button class="filter-chip-btn ${activeStateFilter === state ? 'active' : ''}" data-state="${escapeHtml(state)}">${escapeHtml(state)} (${counts[state]})</button>`
      ))
    ];
    container.innerHTML = buttons.join('');
  }

  function getFilteredCustomers() {
    const q = searchQuery.toLowerCase();
    return customers.filter((c) => {
      if (activeStateFilter !== 'ALL' && c.state !== activeStateFilter) return false;
      if (!q) return true;
      return [c.name, c.cell, c.location, c.state].some((field) => String(field || '').toLowerCase().includes(q));
    });
  }

  function renderCustomerCards() {
    const container = document.getElementById('customerCardsContainer');
    const countLabel = document.getElementById('filteredCountLabel');
    if (!container) return;

    const filtered = getFilteredCustomers();
    countLabel.textContent = `Showing ${filtered.length} of ${customers.length} customers`;

    if (customers.length === 0) {
      container.innerHTML = `
        <div class="empty-directory-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <h4>No Customers Added Yet</h4>
          <p>Click anywhere on the India map, fill out the form, or import an Excel sheet.</p>
          <div class="empty-state-actions">
            <button type="button" class="empty-state-btn-primary" data-empty-action="add">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              Add Customer
            </button>
            <button type="button" class="empty-state-btn-secondary" data-empty-action="excel">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              Upload Excel File
            </button>
            <button type="button" class="empty-state-btn-secondary" data-empty-action="guide">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              View User Guide
            </button>
            <button type="button" class="empty-state-btn-secondary" data-empty-action="sample">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Load 6 Sample Rows
            </button>
          </div>
        </div>`;
      return;
    }

    if (filtered.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding: 2rem 1rem; color: var(--cc-text-muted); font-size: 0.82rem;">No customers matching "${escapeHtml(searchQuery)}".</div>`;
      return;
    }

    container.innerHTML = filtered.map((c) => {
      const cleanPhone = sanitizeDigits(c.cell);
      const waUrl = buildWhatsAppUrl(c.name, c.cell);
      return `
        <div class="customer-card-item" data-id="${c.id}">
          <div class="card-top-line">
            <div class="card-profile">
              <div class="card-avatar-pill">${escapeHtml(getInitials(c.name))}</div>
              <span class="card-full-name">${escapeHtml(c.name)}</span>
            </div>
            <span class="card-sr-tag">#${escapeHtml(c.sr || c.id)}</span>
          </div>
          <div class="card-phone-line">
            ${PHONE_ICON}
            <span>${escapeHtml(c.cell)}</span>
            <button type="button" class="copy-phone-btn" data-action="copy" data-value="${escapeHtml(c.cell)}" title="Copy cell number" aria-label="Copy cell number">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
          </div>
          <div class="card-loc-pill">${PIN_ICON}<span>${escapeHtml(c.location)}</span></div>
          <div class="card-action-ribbon">
            <a href="tel:${encodeURIComponent(cleanPhone)}" class="btn-card-cta" title="Call customer">${PHONE_ICON} Call</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-cta wa-cta" title="Chat on WhatsApp">${WA_ICON} WhatsApp</a>
            <button type="button" class="btn-card-tool" data-action="edit" title="Edit customer" aria-label="Edit customer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
            </button>
            <button type="button" class="btn-card-tool delete-tool" data-action="delete" title="Delete customer" aria-label="Delete customer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </div>`;
    }).join('');
  }

  function editCustomerById(id) {
    const customer = customers.find((c) => c.id === id);
    if (!customer) return;

    document.getElementById('formEditId').value = customer.id;
    document.getElementById('formName').value = customer.name;
    document.getElementById('formCell').value = sanitizeDigits(customer.cell).slice(0, 10);
    document.getElementById('formLocation').value = customer.location;
    document.getElementById('formLat').value = customer.lat ?? '';
    document.getElementById('formLng').value = customer.lng ?? '';
    pickedState = customer.state || '';
    document.getElementById('saveBtnText').textContent = 'Update in Local Storage';
    document.getElementById('cancelEditBtn').style.display = 'inline-block';
    updatePhoneTag(document.getElementById('formCell').value);
    showStatusMsg(`Editing: ${customer.name}`, 'info');

    switchTab('tab-insert');
    document.getElementById('sidebar').classList.add('open');
  }

  function deleteCustomerById(id) {
    const customer = customers.find((c) => c.id === id);
    if (!customer) return;
    if (!confirm(`Remove customer "${customer.name}" from local storage?`)) return;

    customers = customers.filter((c) => c.id !== id);
    saveCustomers();
    render();
    showToast(`Removed "${customer.name}"`, 'info');
  }

  function updatePhoneTag(digits) {
    const tag = document.getElementById('phoneStatusTag');
    if (!tag) return;

    if (!digits) {
      tag.textContent = '10 digits';
      tag.className = 'phone-status-tag';
    } else if (digits.length < 10) {
      tag.textContent = `${digits.length}/10 digits`;
      tag.className = 'phone-status-tag warning';
    } else if (/^[6-9]/.test(digits)) {
      tag.textContent = '✓ Valid 10-digit';
      tag.className = 'phone-status-tag valid';
    } else {
      tag.textContent = 'Start with 6-9';
      tag.className = 'phone-status-tag error';
    }
  }

  function resetCustomerForm() {
    document.getElementById('formEditId').value = '';
    document.getElementById('formName').value = '';
    document.getElementById('formCell').value = '';
    document.getElementById('formLocation').value = '';
    document.getElementById('formLat').value = '';
    document.getElementById('formLng').value = '';
    pickedState = '';
    document.getElementById('saveBtnText').textContent = 'Save to Local Storage';
    document.getElementById('cancelEditBtn').style.display = 'none';
    showStatusMsg('', '');
    updatePhoneTag('');
  }

  function showStatusMsg(msg, type) {
    const el = document.getElementById('geocodeStatusMsg');
    if (!el) return;
    el.textContent = msg;
    el.className = type ? `location-status-badge ${type}` : 'location-status-badge';
  }

  function togglePickMode(active) {
    isPickMode = active;
    const banner = document.getElementById('mapPickBanner');
    const mapEl = document.getElementById('map');
    if (banner) banner.style.display = active ? 'flex' : 'none';
    if (mapEl) mapEl.style.cursor = active ? 'crosshair' : '';
    if (active) showToast('Click anywhere on the India map to select a location', 'info');
  }

  async function handleFormSubmit(event) {
    event.preventDefault();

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

    const validation = validateMobile(cell);
    if (!validation.valid) {
      showToast(validation.error, 'error');
      document.getElementById('formCell').focus();
      return;
    }

    let state = pickedState || detectState(location);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      showStatusMsg('Finding pin...', 'loading');
      const geo = await geocodeLocation(location);
      lat = geo ? geo.lat : 23.5;
      lng = geo ? geo.lng : 78.5;
      state = geo ? geo.state : state;
    }

    let targetId;
    if (editId) {
      targetId = Number(editId);
      const record = customers.find((c) => c.id === targetId);
      if (record) {
        Object.assign(record, { name, cell: validation.phone, location, state, lat, lng });
        showToast(`Updated "${name}"`, 'success');
      }
    } else {
      targetId = nextCustomerId();
      customers.push({
        id: targetId,
        sr: customers.length + 1,
        name,
        cell: validation.phone,
        location,
        state,
        lat,
        lng
      });
      showToast(`Saved "${name}" to Local Storage`, 'success');
    }

    saveCustomers();
    resetCustomerForm();
    render();
    togglePickMode(false);
    switchTab('tab-list');
    if (targetId) flyToCustomer(targetId);
  }

  function handleExcelFile(file) {
    const feedback = document.getElementById('uploadFeedback');
    feedback.style.display = 'block';
    feedback.className = 'upload-feedback-box';
    feedback.textContent = `Reading ${file.name}...`;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const workbook = XLSX.read(new Uint8Array(event.target.result), { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

        if (!rows.length) {
          feedback.className = 'upload-feedback-box error';
          feedback.textContent = 'Uploaded file contains no data rows.';
          return;
        }

        feedback.textContent = `Processing ${rows.length} rows...`;

        const keys = Object.keys(rows[0]);
        const nameKey = keys.find((k) => /name|customer|client/i.test(k)) || keys[1] || 'Name';
        const cellKey = keys.find((k) => /cell|mobile|phone|contact|tel/i.test(k)) || keys[2] || 'Cell';
        const locKey = keys.find((k) => /location|place|city|address|map/i.test(k)) || keys[3] || 'Location';
        const stateKey = keys.find((k) => /^state$/i.test(k));
        const srKey = keys.find((k) => /sr|id|no/i.test(k)) || keys[0] || 'Sr';

        let imported = 0;
        let startId = nextCustomerId();

        for (const row of rows) {
          const name = String(row[nameKey] || '').trim();
          const rawCell = String(row[cellKey] || '').trim();
          const location = String(row[locKey] || '').trim();
          const explicitState = stateKey ? String(row[stateKey] || '').trim() : '';

          if (!name && !rawCell && !location) continue;

          const geo = await geocodeLocation(location || explicitState || 'India');
          const validation = validateMobile(rawCell);

          customers.push({
            id: startId + imported,
            sr: row[srKey] || startId + imported,
            name: name || `Customer ${startId + imported}`,
            cell: validation.valid ? validation.phone : (validation.phone || rawCell || 'N/A'),
            location: location || 'India',
            state: explicitState || (geo ? geo.state : 'India'),
            lat: geo ? geo.lat : 23.5,
            lng: geo ? geo.lng : 78.5
          });
          imported++;
        }

        saveCustomers();
        render();
        fitMapToData();

        feedback.className = 'upload-feedback-box success';
        feedback.textContent = `Imported and mapped ${imported} customer record${imported === 1 ? '' : 's'}.`;
        showToast(`Imported ${imported} customers`, 'success');
        switchTab('tab-list');
      } catch (err) {
        console.error('Excel parse error:', err);
        feedback.className = 'upload-feedback-box error';
        feedback.textContent = `Error reading file: ${err.message}`;
      }
    };

    reader.onerror = () => {
      feedback.className = 'upload-feedback-box error';
      feedback.textContent = 'Could not read file from disk.';
    };

    reader.readAsArrayBuffer(file);
  }

  function loadSampleCustomers() {
    customers = SAMPLE_CUSTOMERS.map((c) => ({ ...c }));
    activeStateFilter = 'ALL';
    saveCustomers();
    render();
    fitMapToData();
    showToast('Loaded 6 sample customer records', 'success');
  }

  function clearAllCustomers() {
    if (!confirm('Clear all customers from local storage? This cannot be undone.')) return;
    customers = [];
    activeStateFilter = 'ALL';
    saveCustomers();
    render();
    fitMapToData();
    showToast('All customer data cleared', 'info');
  }

  function downloadSampleExcel() {
    const rows = SAMPLE_CUSTOMERS.map(({ sr, name, cell, location, state }) => ({
      Sr: sr,
      Name: name,
      Cell: cell,
      Location: location,
      State: state
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Customers');
    XLSX.writeFile(wb, 'India_Customer_Sample_Data.xlsx');
    showToast('Downloaded sample Excel template', 'success');
  }

  function exportCurrentToExcel() {
    if (customers.length === 0) {
      showToast('No customer records to export', 'warning');
      return;
    }

    const rows = customers.map((c, idx) => ({
      Sr: c.sr || idx + 1,
      Name: c.name,
      Cell: c.cell,
      Location: c.location,
      State: c.state,
      Latitude: c.lat,
      Longitude: c.lng
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Customers');
    XLSX.writeFile(wb, 'India_Customers_Export.xlsx');
    showToast(`Exported ${customers.length} records to Excel`, 'success');
  }

  function bindEvents() {
    document.querySelectorAll('.tab-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);

    const appLayout = document.getElementById('appLayout');
    const sidebar = document.getElementById('sidebar');
    const resizeMap = () => setTimeout(() => map.invalidateSize(), 260);

    document.getElementById('collapseSidebarBtn')?.addEventListener('click', () => {
      appLayout.classList.add('sidebar-collapsed');
      resizeMap();
    });

    document.getElementById('openSidebarBtn')?.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.toggle('open');
      } else {
        appLayout.classList.remove('sidebar-collapsed');
      }
      resizeMap();
    });

    document.getElementById('closeSidebarBtn')?.addEventListener('click', () => {
      sidebar.classList.remove('open');
      resizeMap();
    });

    document.getElementById('fitBoundsBtn')?.addEventListener('click', fitMapToData);
    document.getElementById('fitAllPinsBtn')?.addEventListener('click', fitMapToData);

    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput?.addEventListener('input', (event) => {
      searchQuery = event.target.value.trim();
      clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
      renderCustomerCards();
      renderMarkers();
    });

    clearSearchBtn?.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.style.display = 'none';
      renderCustomerCards();
      renderMarkers();
    });

    // Delegated state filter clicks
    document.getElementById('stateFilterPills')?.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-chip-btn');
      if (!btn) return;
      activeStateFilter = btn.dataset.state;
      renderStateFilters();
      renderCustomerCards();
      renderMarkers();
      fitMapToData();
    });

    // Delegated customer card & empty-state clicks
    document.getElementById('customerCardsContainer')?.addEventListener('click', (event) => {
      const emptyBtn = event.target.closest('[data-empty-action]');
      if (emptyBtn) {
        const action = emptyBtn.dataset.emptyAction;
        if (action === 'add') switchTab('tab-insert');
        if (action === 'excel') switchTab('tab-excel');
        if (action === 'guide') switchTab('tab-guide');
        if (action === 'sample') loadSampleCustomers();
        return;
      }

      const card = event.target.closest('.customer-card-item');
      if (!card) return;
      const id = Number(card.dataset.id);
      const actionEl = event.target.closest('[data-action]');

      if (actionEl) {
        event.stopPropagation();
        if (actionEl.dataset.action === 'copy') copyText(actionEl.dataset.value);
        if (actionEl.dataset.action === 'edit') editCustomerById(id);
        if (actionEl.dataset.action === 'delete') deleteCustomerById(id);
        return;
      }

      // Allow Tel/WhatsApp anchor clicks without triggering map fly-to
      if (event.target.closest('a')) return;
      flyToCustomer(id);
    });

    // Form events
    document.getElementById('customerForm')?.addEventListener('submit', handleFormSubmit);
    document.getElementById('pickOnMapToggleBtn')?.addEventListener('click', () => togglePickMode(true));
    document.getElementById('cancelPickModeBtn')?.addEventListener('click', () => togglePickMode(false));
    document.getElementById('cancelEditBtn')?.addEventListener('click', () => {
      resetCustomerForm();
      switchTab('tab-list');
    });

    document.getElementById('formLocation')?.addEventListener('input', () => {
      // Clear stale coordinates if the user manually edits the place name
      document.getElementById('formLat').value = '';
      document.getElementById('formLng').value = '';
      pickedState = '';
    });

    document.getElementById('formCell')?.addEventListener('input', (event) => {
      const digits = sanitizeDigits(event.target.value).slice(0, 10);
      event.target.value = digits;
      updatePhoneTag(digits);
    });

    document.getElementById('geocodePreviewBtn')?.addEventListener('click', async () => {
      const loc = document.getElementById('formLocation').value.trim();
      if (!loc) {
        showStatusMsg('Enter a city, town or district', 'warning');
        return;
      }
      showStatusMsg('Locating on map...', 'loading');
      const geo = await geocodeLocation(loc);
      if (geo) {
        document.getElementById('formLat').value = geo.lat;
        document.getElementById('formLng').value = geo.lng;
        pickedState = geo.state || '';
        showStatusMsg(`Found: ${geo.displayName}`, 'success');
      } else {
        showStatusMsg('Place not found. Try another spelling or select on the map.', 'warning');
      }
    });

    document.querySelectorAll('.chip-suggestion').forEach((chip) => {
      chip.addEventListener('click', async () => {
        const loc = chip.dataset.loc;
        document.getElementById('formLocation').value = loc;
        showStatusMsg('Finding place...', 'loading');
        const geo = await geocodeLocation(loc);
        if (geo) {
          document.getElementById('formLat').value = geo.lat;
          document.getElementById('formLng').value = geo.lng;
          pickedState = geo.state || '';
          showStatusMsg(`Located: ${geo.displayName}`, 'success');
        }
      });
    });

    // Excel & storage controls
    const dropzone = document.getElementById('excelDropzone');
    const fileInput = document.getElementById('excelFileInput');
    if (dropzone && fileInput) {
      dropzone.addEventListener('dragover', (event) => {
        event.preventDefault();
        dropzone.classList.add('dragover');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (event) => {
        event.preventDefault();
        dropzone.classList.remove('dragover');
        if (event.dataTransfer.files.length) handleExcelFile(event.dataTransfer.files[0]);
      });
      fileInput.addEventListener('change', (event) => {
        if (event.target.files.length) {
          handleExcelFile(event.target.files[0]);
          fileInput.value = '';
        }
      });
    }

    document.getElementById('downloadSampleExcelBtn')?.addEventListener('click', downloadSampleExcel);
    document.getElementById('guideDownloadTemplateBtn')?.addEventListener('click', downloadSampleExcel);
    document.getElementById('exportCurrentExcelBtn')?.addEventListener('click', exportCurrentToExcel);
    document.getElementById('resetSampleDataBtn')?.addEventListener('click', loadSampleCustomers);
    document.getElementById('guideLoadSampleBtn')?.addEventListener('click', loadSampleCustomers);
    document.getElementById('clearAllDataBtn')?.addEventListener('click', clearAllCustomers);
    document.getElementById('guideClearAllBtn')?.addEventListener('click', clearAllCustomers);
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === tabId);
    });
  }

  function initTheme() {
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.body.classList.replace('theme-light', 'theme-dark');
    }
  }

  function toggleTheme() {
    const isLight = document.body.classList.contains('theme-light');
    document.body.classList.toggle('theme-light', !isLight);
    document.body.classList.toggle('theme-dark', isLight);
    localStorage.setItem(THEME_KEY, isLight ? 'dark' : 'light');
  }

  function validateMobile(input) {
    if (!input) return { valid: false, phone: '', error: 'Mobile number is required' };
    let digits = sanitizeDigits(input);

    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);

    if (digits.length !== 10) {
      return { valid: false, phone: digits, error: `Mobile number must be exactly 10 digits (got ${digits.length})` };
    }
    if (!/^[6-9]/.test(digits)) {
      return { valid: false, phone: digits, error: 'Indian mobile number must start with 6, 7, 8, or 9' };
    }
    return { valid: true, phone: digits, error: null };
  }

  function sanitizeDigits(value) {
    return String(value ?? '').replace(/\D/g, '');
  }

  function hasValidCoords(record) {
    return typeof record.lat === 'number' && typeof record.lng === 'number' && !Number.isNaN(record.lat) && !Number.isNaN(record.lng);
  }

  function nextCustomerId() {
    return customers.length > 0 ? Math.max(...customers.map((c) => c.id || 0)) + 1 : 1;
  }

  function roundCoord(value) {
    return Number(value.toFixed(5));
  }

  function getInitials(name) {
    const parts = String(name || 'C').trim().split(/\s+/);
    return parts.length === 1
      ? parts[0].slice(0, 2).toUpperCase()
      : (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`Copied ${text}`, 'info'))
        .catch(() => fallbackCopy(text));
      return;
    }
    fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text}`, 'info');
    } catch {
      showToast(`Cell: ${text}`, 'info');
    } finally {
      textarea.remove();
    }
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
})();
