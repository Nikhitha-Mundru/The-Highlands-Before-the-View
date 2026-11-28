(() => {
  'use strict';

  // Orientation-only placement for the study view. These values are not a cited
  // pollen-core coordinate or a historical vegetation dataset.
  const STUDY_VIEW = {
    center: [57.246, -3.626],
    zoom: 11
  };

  // Deliberately approximate map placement for a study marker, not source metadata.
  const APPROXIMATE_CORE_POSITION = [57.255, -3.647];

  const CATEGORIES = {
    pineBirch: {
      label: 'Pine / birch woodland',
      color: '#3d704f',
      border: '#28523a'
    },
    open: {
      label: 'Open scrub / grassland',
      color: '#c78d43',
      border: '#9d682a'
    },
    peat: {
      label: 'Peatland / wetland',
      color: '#6d4d53',
      border: '#50363d'
    },
    high: {
      label: 'High-altitude open ground',
      color: '#89966e',
      border: '#62704e'
    }
  };

  // These hand-drawn shapes are visual prompts. They are intentionally not a
  // geospatial reconstruction and should never be read as data-derived boundaries.
  const PERIODS = {
    early: {
      title: 'Early Holocene',
      date: '~11,500 cal BP',
      note: 'This deliberately broad post-glacial sketch gives open cover more visual weight and treats woodland as tentative. It is a question-led interpretation, not a mapped reconstruction.',
      profileIntro: 'Broad relative bands help compare a possible pattern by elevation. They are not a measured transect.',
      legend: [
        { category: 'pineBirch', detail: 'Small, tentative pockets in this conceptual lens.' },
        { category: 'open', detail: 'Broad visual emphasis in this hand-drawn lens.' },
        { category: 'peat', detail: 'Wet contexts retained without locating individual bogs.' },
        { category: 'high', detail: 'Exposed ground shown as a broad upland context.' }
      ],
      zones: [
        {
          category: 'open',
          label: 'Open scrub / grassland',
          coordinates: [[57.400, -3.950], [57.405, -3.680], [57.350, -3.410], [57.205, -3.350], [57.125, -3.510], [57.145, -3.820], [57.270, -3.950]]
        },
        {
          category: 'high',
          label: 'High-altitude open ground',
          coordinates: [[57.405, -3.610], [57.390, -3.390], [57.300, -3.345], [57.268, -3.480], [57.315, -3.655]]
        },
        {
          category: 'pineBirch',
          label: 'Pine / birch woodland',
          coordinates: [[57.301, -3.805], [57.316, -3.680], [57.284, -3.535], [57.226, -3.548], [57.204, -3.670], [57.236, -3.805]]
        },
        {
          category: 'peat',
          label: 'Peatland / wetland',
          coordinates: [[57.294, -3.825], [57.307, -3.724], [57.279, -3.598], [57.245, -3.500], [57.224, -3.546], [57.242, -3.666], [57.257, -3.784]]
        }
      ],
      profileBands: [
        { elevation: 'Upper / exposed terrain', category: 'high', detail: 'Open ground is the dominant visual pattern in this broad upper band.' },
        { elevation: 'Broad slopes', category: 'open', detail: 'Open scrub / grassland is shown more widely in this schematic.' },
        { elevation: 'Sheltered lower terrain', category: 'open', detail: 'A mostly open pattern is drawn, with only tentative woodland patches.' },
        { elevation: 'Wet valley-floor settings', category: 'peat', detail: 'Wetland / peatland is retained as a local low-lying context.' }
      ]
    },
    pine: {
      title: 'Pine expansion',
      date: '~7,000 cal BP',
      note: 'This lens gives pine / birch woodland a wider illustrative presence on lower terrain while retaining open, wet and exposed contexts. It does not establish where each stand grew.',
      profileIntro: 'Broad relative bands compare one possible woodland-expansion pattern. They remain schematic rather than measured.',
      legend: [
        { category: 'pineBirch', detail: 'Wider illustrative presence on lower terrain.' },
        { category: 'open', detail: 'Open contexts retained alongside woodland.' },
        { category: 'peat', detail: 'Wet settings still shown as local contexts.' },
        { category: 'high', detail: 'Exposed ground remains conceptually open.' }
      ],
      zones: [
        {
          category: 'open',
          label: 'Open scrub / grassland',
          coordinates: [[57.405, -3.950], [57.403, -3.735], [57.355, -3.635], [57.286, -3.455], [57.171, -3.370], [57.122, -3.490], [57.160, -3.760], [57.268, -3.950]]
        },
        {
          category: 'high',
          label: 'High-altitude open ground',
          coordinates: [[57.404, -3.575], [57.387, -3.360], [57.295, -3.335], [57.269, -3.472], [57.315, -3.640]]
        },
        {
          category: 'pineBirch',
          label: 'Pine / birch woodland',
          coordinates: [[57.344, -3.870], [57.360, -3.681], [57.326, -3.468], [57.240, -3.421], [57.174, -3.500], [57.177, -3.704], [57.252, -3.875]]
        },
        {
          category: 'peat',
          label: 'Peatland / wetland',
          coordinates: [[57.300, -3.838], [57.310, -3.722], [57.284, -3.594], [57.246, -3.494], [57.225, -3.545], [57.242, -3.676], [57.260, -3.797]]
        }
      ],
      profileBands: [
        { elevation: 'Upper / exposed terrain', category: 'high', detail: 'Open ground remains the broadest visual pattern in this exposed band.' },
        { elevation: 'Broad upper slopes', category: 'open', detail: 'Open scrub / grassland is retained as a possible slope context.' },
        { elevation: 'Sheltered lower terrain', category: 'pineBirch', detail: 'Pine / birch woodland is given wider illustrative presence here.' },
        { elevation: 'Wet valley-floor settings', category: 'peat', detail: 'Wetland / peatland remains a local low-lying context in the sketch.' }
      ]
    },
    late: {
      title: 'Late Holocene',
      date: '~4,000 cal BP',
      note: 'This lens keeps woodland, open ground and peatland as coexisting conceptual contexts. It cannot resolve local change, disturbance or land use at a site scale.',
      profileIntro: 'Broad relative bands suggest a mixed landscape context by elevation. They do not document an observed historical transect.',
      legend: [
        { category: 'pineBirch', detail: 'A broad mixed woodland context, not mapped stands.' },
        { category: 'open', detail: 'Open ground retained as a coexisting context.' },
        { category: 'peat', detail: 'Wetland / peatland given a stronger local visual role.' },
        { category: 'high', detail: 'Exposed upper ground remains conceptually open.' }
      ],
      zones: [
        {
          category: 'open',
          label: 'Open scrub / grassland',
          coordinates: [[57.404, -3.945], [57.395, -3.700], [57.345, -3.575], [57.295, -3.430], [57.175, -3.365], [57.125, -3.495], [57.162, -3.763], [57.274, -3.945]]
        },
        {
          category: 'high',
          label: 'High-altitude open ground',
          coordinates: [[57.402, -3.568], [57.384, -3.350], [57.291, -3.337], [57.268, -3.474], [57.315, -3.636]]
        },
        {
          category: 'pineBirch',
          label: 'Pine / birch woodland',
          coordinates: [[57.333, -3.858], [57.349, -3.680], [57.322, -3.502], [57.252, -3.450], [57.185, -3.519], [57.181, -3.695], [57.245, -3.840]]
        },
        {
          category: 'peat',
          label: 'Peatland / wetland',
          coordinates: [[57.313, -3.850], [57.322, -3.732], [57.292, -3.578], [57.248, -3.478], [57.217, -3.538], [57.232, -3.688], [57.260, -3.812]]
        }
      ],
      profileBands: [
        { elevation: 'Upper / exposed terrain', category: 'high', detail: 'Open ground is retained as the broadest illustrative upper pattern.' },
        { elevation: 'Broad upper slopes', category: 'open', detail: 'Open scrub / grassland remains a possible context on broad slopes.' },
        { elevation: 'Sheltered lower terrain', category: 'pineBirch', detail: 'Woodland is shown as a mixed broad context, not a continuous cover claim.' },
        { elevation: 'Wet valley-floor settings', category: 'peat', detail: 'Peatland / wetland is visually prominent as a local setting in this lens.' }
      ]
    }
  };

  const state = {
    period: 'early',
    zonesVisible: true,
    baseMap: 'street'
  };

  const elements = {
    map: document.getElementById('map'),
    mapPeriodChip: document.getElementById('map-period-chip'),
    resetView: document.getElementById('reset-view'),
    zonesToggle: document.getElementById('zones-toggle'),
    baseMapNote: document.getElementById('basemap-note'),
    legendList: document.getElementById('legend-list'),
    currentDate: document.getElementById('current-period-date'),
    currentTitle: document.getElementById('current-period-title'),
    periodNote: document.getElementById('period-note'),
    profileContext: document.getElementById('profile-context'),
    profileGraphic: document.getElementById('profile-graphic'),
    profileList: document.getElementById('profile-list'),
    mapStatus: document.getElementById('map-status')
  };

  const periodInputs = Array.from(document.querySelectorAll('input[name=period]'));
  const baseMapInputs = Array.from(document.querySelectorAll('input[name=basemap]'));

  let map = null;
  let zoneLayer = null;
  let baseLayers = {};
  let statusTimer = 0;

  if (!elements.map) {
    return;
  }

  document.documentElement.classList.remove('no-js');
  document.documentElement.classList.add('js');

  bindControls();
  renderPeriod(state.period, false);
  initialiseMap();

  function bindControls() {
    periodInputs.forEach((input) => {
      input.addEventListener('change', () => {
        if (input.checked) {
          renderPeriod(input.value, true);
        }
      });
    });

    baseMapInputs.forEach((input) => {
      input.addEventListener('change', () => {
        if (input.checked) {
          applyBaseMap(input.value, true);
        }
      });
    });

    elements.zonesToggle.addEventListener('change', () => {
      state.zonesVisible = elements.zonesToggle.checked;
      refreshZoneLayer();
      updateStatus(state.zonesVisible
        ? 'Illustrative conceptual zones are displayed. Their outlines are not data-derived boundaries.'
        : 'Illustrative conceptual zones are hidden. The approximate study marker remains visible.');
    });

    elements.resetView.addEventListener('click', () => {
      if (!map) {
        updateStatus('The interactive map is unavailable, so the study view cannot be reset.');
        return;
      }

      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      map.closePopup();
      map.setView(STUDY_VIEW.center, STUDY_VIEW.zoom, { animate: !reduceMotion });
      updateStatus('Study view reset to the approximate Abernethy Forest and Strathspey orientation.');
    });
  }

  function renderPeriod(key, announceSelection) {
    const period = PERIODS[key];
    if (!period) {
      return;
    }

    state.period = key;

    periodInputs.forEach((input) => {
      input.checked = input.value === key;
    });

    elements.currentDate.textContent = period.date;
    elements.currentTitle.textContent = period.title;
    elements.periodNote.textContent = period.note;
    elements.profileContext.textContent = `${period.title} lens. ${period.profileIntro}`;
    elements.mapPeriodChip.textContent = `${period.title} · ${period.date}`;

    renderLegend(period);
    renderProfile(key, period);
    refreshZoneLayer();

    if (announceSelection) {
      updateStatus(`${period.title}, ${period.date}, selected. The conceptual map, key, note and schematic elevation profile have been updated.`);
    }
  }

  function renderLegend(period) {
    elements.legendList.replaceChildren();

    period.legend.forEach((entry) => {
      const category = CATEGORIES[entry.category];
      const item = document.createElement('li');
      const swatch = document.createElement('span');
      const content = document.createElement('span');
      const title = document.createElement('strong');
      const detail = document.createElement('small');

      swatch.className = 'legend-swatch';
      swatch.setAttribute('aria-hidden', 'true');
      swatch.style.setProperty('--swatch', category.color);
      title.textContent = category.label;
      detail.textContent = entry.detail;

      content.append(title, detail);
      item.append(swatch, content);
      elements.legendList.append(item);
    });
  }

  function renderProfile(key, period) {
    elements.profileGraphic.innerHTML = buildProfileSvg(key, period);
    elements.profileList.replaceChildren();

    period.profileBands.forEach((band) => {
      const category = CATEGORIES[band.category];
      const item = document.createElement('li');
      const dot = document.createElement('span');
      const content = document.createElement('span');
      const label = document.createElement('strong');
      const detail = document.createElement('small');

      dot.className = 'profile-dot';
      dot.setAttribute('aria-hidden', 'true');
      dot.style.backgroundColor = category.color;
      label.textContent = band.elevation;
      detail.textContent = band.detail;

      content.append(label, detail);
      item.append(dot, content);
      elements.profileList.append(item);
    });
  }

  function buildProfileSvg(key, period) {
    const slots = [
      { y: 18, height: 60 },
      { y: 78, height: 54 },
      { y: 132, height: 55 },
      { y: 187, height: 57 }
    ];
    const clipId = `mountain-clip-${key}`;
    const titleId = `profile-title-${key}`;
    const descId = `profile-desc-${key}`;
    const mountainPath = 'M 38 244 C 65 203 94 167 128 123 C 157 83 170 34 180 22 C 191 48 210 96 243 135 C 274 171 296 210 322 244 Z';

    const bands = period.profileBands.map((band, index) => {
      const slot = slots[index];
      return `<rect x='28' y='${slot.y}' width='294' height='${slot.height}' fill='${CATEGORIES[band.category].color}' opacity='0.9'></rect>`;
    }).join('');

    const dividers = slots.slice(1).map((slot) => {
      return `<path d='M 32 ${slot.y} H 328' fill='none' stroke='#fffdf8' stroke-opacity='0.64' stroke-width='1.5'></path>`;
    }).join('');

    return `<svg viewBox='0 0 360 278' role='img' aria-labelledby='${titleId} ${descId}'>
      <title id='${titleId}'>${period.title} relative-elevation schematic</title>
      <desc id='${descId}'>The colours show a broad illustrative pattern from exposed upper ground to wetter lower terrain. This is a schematic inference, not an observed historical elevation measurement.</desc>
      <defs>
        <clipPath id='${clipId}'>
          <path d='${mountainPath}'></path>
        </clipPath>
      </defs>
      <g clip-path='url(#${clipId})'>
        ${bands}
        ${dividers}
      </g>
      <path d='${mountainPath}' fill='none' stroke='#334438' stroke-width='2'></path>
      <path d='M 28 244 H 332' fill='none' stroke='#334438' stroke-width='2'></path>
      <text x='29' y='265' fill='#59665c' font-family='system-ui, sans-serif' font-size='11'>lower terrain</text>
      <text x='228' y='26' fill='#59665c' font-family='system-ui, sans-serif' font-size='11'>more exposed</text>
    </svg>`;
  }

  function initialiseMap() {
    if (!window.L) {
      showMapFallback();
      return;
    }

    try {
      const loading = elements.map.querySelector('.map-loading');
      if (loading) {
        loading.remove();
      }

      map = window.L.map(elements.map, {
        zoomControl: false,
        attributionControl: true,
        keyboard: true,
        preferCanvas: false
      }).setView(STUDY_VIEW.center, STUDY_VIEW.zoom);

      map.getContainer().setAttribute('aria-label', 'Interactive map of the approximate Abernethy Forest and Strathspey study area.');
      map.getContainer().setAttribute('aria-describedby', 'map-caption map-keyboard-help');

      window.L.control.zoom({ position: 'topleft' }).addTo(map);
      window.L.control.scale({ position: 'bottomleft', imperial: false, maxWidth: 120 }).addTo(map);

      baseLayers = {
        street: window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: `&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors`
        }),
        terrain: window.L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
          maxZoom: 17,
          attribution: `Map data: &copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors, <a href='https://opentopomap.org'>OpenTopoMap</a> (modern terrain context)`
        })
      };

      applyBaseMap(state.baseMap, false);
      zoneLayer = window.L.layerGroup().addTo(map);
      addApproximateMarker();
      refreshZoneLayer();

      window.requestAnimationFrame(() => {
        map.invalidateSize();
      });

      updateStatus('Interactive map ready. Conceptual zones are illustrative and the pollen-core marker is approximate.');
    } catch (error) {
      if (map) {
        map.remove();
      }
      map = null;
      showMapFallback();
    }
  }

  function applyBaseMap(key, announceSelection) {
    if (!baseLayers[key] || !map) {
      state.baseMap = key;
      updateBaseMapNote(key);
      if (announceSelection) {
        updateStatus(`${key === 'terrain' ? 'Modern terrain' : 'Street map'} option selected. The interactive map is currently unavailable.`);
      }
      return;
    }

    Object.values(baseLayers).forEach((layer) => {
      if (map.hasLayer(layer)) {
        map.removeLayer(layer);
      }
    });

    baseLayers[key].addTo(map);
    state.baseMap = key;
    baseMapInputs.forEach((input) => {
      input.checked = input.value === key;
    });
    updateBaseMapNote(key);

    if (announceSelection) {
      const message = key === 'terrain'
        ? 'Modern terrain selected. This is a present-day topographic reference, not a historical elevation surface.'
        : 'Street map selected. Roads, place names and landforms are present-day orientation aids.';
      updateStatus(message);
    }
  }

  function updateBaseMapNote(key) {
    elements.baseMapNote.textContent = key === 'terrain'
      ? 'Modern terrain selected. OpenTopoMap is a present-day topographic reference, not a historical elevation surface.'
      : 'Street map selected. Roads, names and landforms are present-day orientation aids.';
  }

  function refreshZoneLayer() {
    if (!map || !zoneLayer) {
      return;
    }

    zoneLayer.clearLayers();
    if (!state.zonesVisible) {
      return;
    }

    const period = PERIODS[state.period];
    period.zones.forEach((zone) => {
      const category = CATEGORIES[zone.category];
      const polygon = window.L.polygon(zone.coordinates, {
        color: category.border,
        weight: 1.8,
        opacity: 0.9,
        fillColor: category.color,
        fillOpacity: 0.28,
        dashArray: '5 6',
        className: `zone-path zone-path--${zone.category}`
      });

      polygon.bindTooltip(`${zone.label} · conceptual zone`, {
        sticky: true,
        className: 'zone-tooltip'
      });
      polygon.bindPopup(createZonePopup(period, zone), { maxWidth: 280 });
      polygon.on('add', () => {
        window.requestAnimationFrame(() => {
          makePolygonAccessible(polygon, zone, period);
        });
      });
      polygon.addTo(zoneLayer);
    });
  }

  function createZonePopup(period, zone) {
    const wrapper = document.createElement('div');
    const heading = document.createElement('h4');
    const firstParagraph = document.createElement('p');
    const secondParagraph = document.createElement('p');

    wrapper.className = 'zone-popup';
    heading.textContent = zone.label;
    firstParagraph.textContent = `This hand-drawn zone is an illustrative prompt for the ${period.title} lens. Its edge is not data-derived and does not claim a precise past boundary.`;
    secondParagraph.textContent = 'A local pollen core does not show cover at every point in this shape.';

    wrapper.append(heading, firstParagraph, secondParagraph);
    return wrapper;
  }

  function makePolygonAccessible(polygon, zone, period) {
    const path = polygon.getElement();
    if (!path) {
      return;
    }

    path.setAttribute('tabindex', '0');
    path.setAttribute('role', 'button');
    path.setAttribute('aria-label', `${zone.label}. Illustrative conceptual zone for the ${period.title} lens. Press Enter for the interpretation note.`);
    path.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        polygon.openPopup();
      }
    });
  }

  function addApproximateMarker() {
    const icon = window.L.divIcon({
      className: 'approx-core-icon',
      html: `<span class='core-dot' aria-hidden='true'></span>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      tooltipAnchor: [0, -13]
    });

    const marker = window.L.marker(APPROXIMATE_CORE_POSITION, {
      icon,
      keyboard: true,
      title: 'Approximate pollen-core study marker. Exact coordinate is unverified.',
      zIndexOffset: 1000
    });

    marker.bindTooltip('Approximate pollen-core marker', {
      permanent: true,
      direction: 'top',
      className: 'core-tooltip',
      opacity: 1
    });
    marker.bindPopup(createMarkerPopup(), { maxWidth: 270 });
    marker.on('add', () => {
      window.requestAnimationFrame(() => {
        const element = marker.getElement();
        if (!element) {
          return;
        }
        element.setAttribute('role', 'button');
        element.setAttribute('tabindex', '0');
        element.setAttribute('aria-label', 'Approximate pollen-core study marker. Exact coordinate must be verified from the original dataset before publication.');
        element.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            marker.openPopup();
          }
        });
      });
    });
    marker.addTo(map);
  }

  function createMarkerPopup() {
    const wrapper = document.createElement('div');
    const heading = document.createElement('h4');
    const note = document.createElement('p');

    wrapper.className = 'zone-popup';
    heading.textContent = 'Approximate study marker';
    note.textContent = 'This point is for orientation only. Verify the exact pollen-core coordinate from the original dataset before publication or citation.';
    wrapper.append(heading, note);
    return wrapper;
  }

  function showMapFallback() {
    elements.map.replaceChildren();
    elements.map.classList.add('map-unavailable');

    const message = document.createElement('div');
    const heading = document.createElement('h4');
    const text = document.createElement('p');

    message.className = 'map-unavailable-content';
    heading.textContent = 'Interactive map unavailable';
    text.textContent = 'The period notes, conceptual key and schematic profile remain available. Leaflet and map tiles need a network connection.';
    message.append(heading, text);
    elements.map.append(message);

    updateStatus('Interactive map unavailable. The non-map interpretation panels remain available.');
  }

  function updateStatus(message) {
    window.clearTimeout(statusTimer);
    elements.mapStatus.textContent = '';
    statusTimer = window.setTimeout(() => {
      elements.mapStatus.textContent = message;
    }, 40);
  }
})();