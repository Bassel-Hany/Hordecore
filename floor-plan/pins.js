// ─── Pin data ─────────────────────────────────────────────────────────────────
// Coordinates are percentages of the floor image (width × height).
// They are placed to match the top-view render supplied by the team.

const PINS = [
  // ── Offices / rooms ───────────────────────────────────────────────────────
  {
    id: 'office-01', type: 'office', label: 'Executive Suite',
    x: 72, y: 14,
    meta: { Floor: 'L3', Area: '180 m²', Capacity: '12 people' },
    status: 'online',
  },
  {
    id: 'office-02', type: 'office', label: 'Open Workspace',
    x: 55, y: 22,
    meta: { Floor: 'L3', Area: '420 m²', Capacity: '48 people' },
    status: 'online',
  },
  {
    id: 'office-03', type: 'office', label: 'Meeting Room A',
    x: 40, y: 18,
    meta: { Floor: 'L3', Area: '60 m²', Capacity: '10 people' },
    status: 'standby',
  },
  {
    id: 'office-04', type: 'office', label: 'Server Room',
    x: 82, y: 35,
    meta: { Floor: 'L3', Area: '45 m²', Access: 'Restricted' },
    status: 'online',
  },
  {
    id: 'office-05', type: 'office', label: 'Kitchen & Break',
    x: 60, y: 55,
    meta: { Floor: 'L3', Area: '95 m²', Capacity: '30 people' },
    status: 'online',
  },
  {
    id: 'office-06', type: 'office', label: 'Storage',
    x: 78, y: 78,
    meta: { Floor: 'L3', Area: '70 m²', Access: 'Staff only' },
    status: 'standby',
  },
  {
    id: 'office-07', type: 'office', label: 'Stairwell North',
    x: 87, y: 60,
    meta: { Floor: 'L3', Area: '32 m²', Access: 'Public' },
    status: 'online',
  },
  {
    id: 'office-08', type: 'office', label: 'Utility Corridor',
    x: 44, y: 68,
    meta: { Floor: 'L3', Area: '85 m²', Access: 'Maintenance' },
    status: 'standby',
  },

  // ── Pumps ─────────────────────────────────────────────────────────────────
  {
    id: 'pump-01', type: 'pump', label: 'Pump Station A',
    x: 37, y: 45,
    meta: { Model: 'Grundfos CM10', Flow: '120 L/min', Pressure: '4.2 bar' },
    status: 'online',
  },
  {
    id: 'pump-02', type: 'pump', label: 'Pump Station B',
    x: 48, y: 52,
    meta: { Model: 'Grundfos CM10', Flow: '95 L/min', Pressure: '3.8 bar' },
    status: 'standby',
  },
  {
    id: 'pump-03', type: 'pump', label: 'Fire Pump',
    x: 30, y: 58,
    meta: { Model: 'Ebara FP-80', Flow: '500 L/min', Pressure: '8.5 bar' },
    status: 'online',
  },
  {
    id: 'pump-04', type: 'pump', label: 'Chiller Pump',
    x: 53, y: 42,
    meta: { Model: 'Taco 4900', Flow: '200 L/min', Pressure: '5.1 bar' },
    status: 'offline',
  },

  // ── Lights ────────────────────────────────────────────────────────────────
  {
    id: 'light-01', type: 'light', label: 'Globe Light 1',
    x: 62, y: 8,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'North Wing' },
    status: 'online',
  },
  {
    id: 'light-02', type: 'light', label: 'Globe Light 2',
    x: 75, y: 12,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'North Wing' },
    status: 'online',
  },
  {
    id: 'light-03', type: 'light', label: 'Globe Light 3',
    x: 88, y: 18,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'East Wing' },
    status: 'online',
  },
  {
    id: 'light-04', type: 'light', label: 'Globe Light 4',
    x: 65, y: 28,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'Central' },
    status: 'standby',
  },
  {
    id: 'light-05', type: 'light', label: 'Globe Light 5',
    x: 80, y: 42,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'East Wing' },
    status: 'online',
  },
  {
    id: 'light-06', type: 'light', label: 'Globe Light 6',
    x: 90, y: 48,
    meta: { Type: 'LED Globe', Wattage: '18 W', Zone: 'South-East' },
    status: 'offline',
  },

  // ── HVAC ──────────────────────────────────────────────────────────────────
  {
    id: 'hvac-01', type: 'hvac', label: 'AHU — Unit 1',
    x: 18, y: 48,
    meta: { Model: 'Daikin AHU-4', Airflow: '8000 CFM', Zone: 'West Wing' },
    status: 'online',
  },
  {
    id: 'hvac-02', type: 'hvac', label: 'AHU — Unit 2',
    x: 22, y: 58,
    meta: { Model: 'Daikin AHU-4', Airflow: '8000 CFM', Zone: 'West Wing' },
    status: 'online',
  },
  {
    id: 'hvac-03', type: 'hvac', label: 'AHU — Unit 3',
    x: 14, y: 65,
    meta: { Model: 'Daikin AHU-2', Airflow: '4000 CFM', Zone: 'Rooftop' },
    status: 'standby',
  },
  {
    id: 'hvac-04', type: 'hvac', label: 'Cooling Tower',
    x: 10, y: 78,
    meta: { Model: 'Evapco AT-150', Capacity: '150 ton', Zone: 'Rooftop' },
    status: 'online',
  },
];

// ─── SVG icons per type ───────────────────────────────────────────────────────
const ICONS = {
  office: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <rect x="1" y="1" width="10" height="10" rx="1.5" stroke="currentColor" stroke-width="1.3"/>
    <path d="M1 5h10" stroke="currentColor" stroke-width="1.3"/>
    <path d="M5 5v6" stroke="currentColor" stroke-width="1.3"/>
  </svg>`,
  pump: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="4.5" stroke="currentColor" stroke-width="1.3"/>
    <circle cx="6" cy="6" r="1.5" fill="currentColor"/>
    <path d="M6 1.5V3M6 9v1.5M1.5 6H3M9 6h1.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`,
  light: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="5" r="2.5" stroke="currentColor" stroke-width="1.3"/>
    <path d="M6 8v2M4 9.5h4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M6 1V2M10 5h1M1 5h1M8.6 2.4l-.7.7M4.1 3.1l-.7-.7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,
  hvac: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <rect x="1" y="3" width="10" height="6" rx="1.2" stroke="currentColor" stroke-width="1.3"/>
    <path d="M4 6h4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M3 1.5L3 3M6 1.5V3M9 1.5V3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,
};

const LARGE_ICONS = {
  office: '🏢', pump: '⚙️', light: '💡', hvac: '❄️',
};

// ─── State ────────────────────────────────────────────────────────────────────
let activeFilter = 'all';
let selectedId   = null;
let scale        = 1;
let translateX   = 0;
let translateY   = 0;

// ─── DOM refs ─────────────────────────────────────────────────────────────────
const canvasWrap   = document.getElementById('canvas-wrap');
const canvas       = document.getElementById('canvas');
const pinsLayer    = document.getElementById('pins-layer');
const detailPanel  = document.getElementById('detail-panel');
const detailContent= document.getElementById('detail-content');
const detailIcon   = document.getElementById('detail-icon');
const detailTitle  = document.getElementById('detail-title');
const detailType   = document.getElementById('detail-type');
const detailMeta   = document.getElementById('detail-meta');
const detailStatus = document.getElementById('detail-status');
const detailClose  = document.getElementById('detail-close');
const floorImg     = document.getElementById('floor-img');

// ─── Build pins ───────────────────────────────────────────────────────────────
function createPin(pin) {
  const el = document.createElement('div');
  el.className = 'pin';
  el.dataset.id   = pin.id;
  el.dataset.type = pin.type;
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', pin.label);
  el.setAttribute('tabindex', '0');

  el.style.left = pin.x + '%';
  el.style.top  = pin.y + '%';

  el.innerHTML = `
    <div class="pin__bubble">
      <span class="pin__icon">${ICONS[pin.type]}</span>
      ${pin.label}
    </div>
    <div class="pin__dot"></div>
  `;

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    selectPin(pin.id);
  });

  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectPin(pin.id);
    }
  });

  pinsLayer.appendChild(el);
}

PINS.forEach(createPin);

// ─── Selection ────────────────────────────────────────────────────────────────
function selectPin(id) {
  if (selectedId === id) {
    deselectPin();
    return;
  }

  // Deselect previous
  if (selectedId) {
    document.querySelector(`.pin[data-id="${selectedId}"]`)?.classList.remove('selected');
  }

  selectedId = id;
  document.querySelector(`.pin[data-id="${id}"]`)?.classList.add('selected');

  const pin = PINS.find(p => p.id === id);
  showDetail(pin);
}

function deselectPin() {
  if (selectedId) {
    document.querySelector(`.pin[data-id="${selectedId}"]`)?.classList.remove('selected');
  }
  selectedId = null;
  hideDetail();
}

// ─── Detail panel ─────────────────────────────────────────────────────────────
function showDetail(pin) {
  detailPanel.querySelector('.detail-panel__empty').hidden = true;
  detailContent.hidden = false;

  // Icon bg matches type colour
  const colours = {
    office: ['rgba(79,142,247,.2)', '#4f8ef7'],
    pump:   ['rgba(247,79,110,.2)', '#f74f6e'],
    light:  ['rgba(247,193,79,.2)', '#f7c14f'],
    hvac:   ['rgba(79,247,184,.2)', '#4ff7b8'],
  };
  const [bg, fg] = colours[pin.type];
  detailIcon.style.background = bg;
  detailIcon.style.color      = fg;
  detailIcon.textContent      = LARGE_ICONS[pin.type];

  detailTitle.textContent = pin.label;
  detailType.textContent  = pin.type.toUpperCase();

  detailMeta.innerHTML = Object.entries(pin.meta).map(([k, v]) => `
    <div class="meta-row">
      <span class="meta-row__label">${k}</span>
      <span class="meta-row__value">${v}</span>
    </div>
  `).join('');

  const statusLabel = { online: 'Online', offline: 'Offline', standby: 'Standby' };
  detailStatus.className = `status-badge ${pin.status}`;
  detailStatus.textContent = statusLabel[pin.status];
}

function hideDetail() {
  detailPanel.querySelector('.detail-panel__empty').hidden = false;
  detailContent.hidden = true;
}

detailClose.addEventListener('click', deselectPin);
canvasWrap.addEventListener('click', deselectPin);

// ─── Filter ───────────────────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.pin').forEach(pin => {
      const matches = activeFilter === 'all' || pin.dataset.type === activeFilter;
      pin.classList.toggle('hidden', !matches);
    });

    // Deselect if filtered out
    if (selectedId) {
      const sel = PINS.find(p => p.id === selectedId);
      if (sel && activeFilter !== 'all' && sel.type !== activeFilter) deselectPin();
    }
  });
});

// ─── Pan & zoom ───────────────────────────────────────────────────────────────
function applyTransform() {
  canvas.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
}

// Initial fit: center the floor plan in the viewport
function fitToView() {
  const wrapW = canvasWrap.clientWidth;
  const wrapH = canvasWrap.clientHeight;
  const imgW  = floorImg.offsetWidth  || 1400;
  const imgH  = floorImg.offsetHeight || 787;

  scale = Math.min(wrapW / imgW, wrapH / imgH) * 0.92;
  translateX = (wrapW - imgW * scale) / 2;
  translateY = (wrapH - imgH * scale) / 2;
  applyTransform();
}

floorImg.addEventListener('load', fitToView);
if (floorImg.complete) fitToView();

// Zoom buttons
document.getElementById('zoom-in').addEventListener('click', () => zoom(1.15));
document.getElementById('zoom-out').addEventListener('click', () => zoom(1 / 1.15));
document.getElementById('zoom-reset').addEventListener('click', fitToView);

function zoom(factor, cx, cy) {
  const wrapRect = canvasWrap.getBoundingClientRect();
  const pivotX = cx ?? wrapRect.width / 2;
  const pivotY = cy ?? wrapRect.height / 2;

  const newScale = Math.max(0.2, Math.min(5, scale * factor));
  const ratio    = newScale / scale;

  translateX = pivotX - ratio * (pivotX - translateX);
  translateY = pivotY - ratio * (pivotY - translateY);
  scale = newScale;
  applyTransform();
}

// Wheel zoom
canvasWrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  const rect = canvasWrap.getBoundingClientRect();
  zoom(e.deltaY < 0 ? 1.1 : 0.9, e.clientX - rect.left, e.clientY - rect.top);
}, { passive: false });

// Pointer pan
let dragging = false;
let lastX = 0, lastY = 0;
let didDrag = false;

canvasWrap.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.pin')) return;
  dragging = true;
  didDrag  = false;
  lastX = e.clientX;
  lastY = e.clientY;
  canvasWrap.classList.add('dragging');
  canvasWrap.setPointerCapture(e.pointerId);
});

canvasWrap.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  if (Math.abs(dx) + Math.abs(dy) > 2) didDrag = true;
  translateX += dx;
  translateY += dy;
  lastX = e.clientX;
  lastY = e.clientY;
  applyTransform();
});

canvasWrap.addEventListener('pointerup', () => {
  dragging = false;
  canvasWrap.classList.remove('dragging');
});

// Prevent deselect when user was dragging (not clicking)
canvasWrap.addEventListener('click', (e) => {
  if (didDrag) { didDrag = false; return; }
  if (!e.target.closest('.pin')) deselectPin();
});
