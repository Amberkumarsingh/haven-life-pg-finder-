/**
 * Haven Living — 360° Room Viewer & 2D Architectural Floor Plan Module
 * Phase 5: 360° Room Viewer & Floor Layout
 * 
 * Provides interactive drag/touch panoramic navigation, auto-rotation,
 * clickable room feature hotspots, and 2D architectural blueprint inspection.
 */

let currentInspectProperty = null;
let currentPanoramaIndex = 0;
let panOffsetPercent = -18;
let isDraggingPano = false;
let dragStartX = 0;
let dragStartOffset = -18;
let autoPanInterval = null;

/**
 * Opens the 360° / Floor Plan Inspection modal
 * @param {string} propId 
 * @param {string} initialTab ('360' | 'floor')
 */
function openInspectionModal(propId, initialTab = '360') {
  const propertiesList = window.PROPERTIES || [];
  const prop = propertiesList.find(p => p.id === propId);
  if (!prop) return;
  currentInspectProperty = prop;

  // Populate Header & Info
  document.getElementById('inspectTitle').textContent = prop.name;
  document.getElementById('inspectOccupancyBadge').textContent = `${prop.occupancy} • ${prop.sharingOptions.join('/')}`;
  document.getElementById('inspectDistanceBadge').innerHTML = `<i class="ph-fill ph-map-pin text-[#D5C9B8]"></i> ${prop.distanceKm} km from ${prop.nearestCampus}`;
  document.getElementById('inspectAddressText').textContent = prop.neighborhood;
  document.getElementById('inspectPhoneText').textContent = prop.phone;
  document.getElementById('inspectPhoneLink').href = `tel:${prop.phone.replace(/\s+/g, '')}`;
  document.getElementById('inspectMapsLink').href = prop.mapsUrl;

  const dirLink = document.getElementById('inspectDirectionsLink');
  if (dirLink) {
    dirLink.href = `https://www.google.com/maps/dir/?api=1&origin=Lovely+Professional+University+Phagwara&destination=${encodeURIComponent(prop.name + ' ' + prop.neighborhood)}`;
  }

  // Fees, Curfew, Meals & Amenities
  document.getElementById('inspectRent').textContent = window.formatINR ? window.formatINR(prop.monthlyRent) : `₹${prop.monthlyRent}`;
  document.getElementById('inspectDeposit').textContent = window.formatINR ? window.formatINR(prop.securityDeposit) : `₹${prop.securityDeposit}`;
  document.getElementById('inspectCurfewText').textContent = prop.curfew;
  document.getElementById('inspectMealSummary').textContent = prop.mealSummary;
  document.getElementById('inspectMealMenu').textContent = prop.mealMenu;
  document.getElementById('inspectAvailableBeds').textContent = `${prop.availableBeds} Beds Left`;

  const rulesListEl = document.getElementById('inspectRulesList');
  if (rulesListEl) {
    rulesListEl.innerHTML = prop.rules.map(r => `<li class="flex items-start gap-1.5"><i class="ph-bold ph-check text-[#4F614A] mt-0.5"></i><span>${r}</span></li>`).join('');
  }

  const amenitiesListEl = document.getElementById('inspectAmenitiesList');
  if (amenitiesListEl) {
    amenitiesListEl.innerHTML = prop.amenities.map(a => `<span class="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E5DDD0] text-xs font-semibold text-[#59483B]">${a}</span>`).join('');
  }

  // Set carpet area
  const floorDimEl = document.getElementById('floorPlanDimensions');
  if (floorDimEl) {
    floorDimEl.textContent = `Carpet Area: ${prop.carpetArea || "240 sq.ft (16' × 15')"}`;
  }

  // Switch initial tab
  switchInspectTab(initialTab);

  document.getElementById('inspectionModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the inspection modal and halts auto-panning
 */
function closeInspectionModal() {
  stopAutoPan();
  document.getElementById('inspectionModal').classList.add('hidden');
  document.body.style.overflow = '';
}

/**
 * Toggles between 360° Photo View and 2D Floor Layout
 * @param {string} tab ('360' | 'floor')
 */
function switchInspectTab(tab) {
  const btn360 = document.getElementById('tab360Btn');
  const btnFloor = document.getElementById('tabFloorBtn');
  const view360 = document.getElementById('view360Container');
  const viewFloor = document.getElementById('viewFloorContainer');
  const angleGroup = document.getElementById('angleSwitcherGroup');

  if (tab === '360') {
    btn360.className = 'flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#3D3128] text-[#FAF7F2] transition';
    btnFloor.className = 'flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#59483B] hover:text-[#3D3128] transition';
    view360.classList.remove('hidden');
    viewFloor.classList.add('hidden');
    angleGroup.classList.remove('hidden');
    switchPanoramaAngle(0);
  } else {
    btnFloor.className = 'flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#3D3128] text-[#FAF7F2] transition';
    btn360.className = 'flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#59483B] hover:text-[#3D3128] transition';
    view360.classList.add('hidden');
    viewFloor.classList.remove('hidden');
    angleGroup.classList.add('hidden');
    stopAutoPan();
    selectFloorZone('bed');
  }
}

/**
 * Switches panorama viewpoint angle (Primary / Study / Washroom)
 * @param {number} angleIdx 
 */
function switchPanoramaAngle(angleIdx) {
  if (!currentInspectProperty) return;
  currentPanoramaIndex = angleIdx;
  const panoramas = currentInspectProperty.panoramas || [];
  const panoData = panoramas[angleIdx] || panoramas[0] || {};

  document.querySelectorAll('.angle-btn').forEach((btn, idx) => {
    btn.className = idx === angleIdx
      ? 'angle-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-[#3D3128] text-[#FAF7F2] whitespace-nowrap'
      : 'angle-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FFFDF9] text-[#59483B] border border-[#D5C9B8] hover:bg-[#EAE0D2] whitespace-nowrap';
  });

  const img = document.getElementById('panoramaImage');
  if (img) {
    img.src = panoData.url || currentInspectProperty.coverImage;
    img.onerror = () => { img.src = 'https://placehold.co/1800x650/3D3128/FAF7F2?text=360+Degree+Room+View'; };
  }

  const hotspotsContainer = document.getElementById('panoramaHotspots');
  if (hotspotsContainer) {
    const hotspots = panoData.hotspots || [];
    hotspotsContainer.innerHTML = hotspots.map((spot, idx) => `
      <button
        type="button"
        onclick="showHotspotInfo(${idx})"
        style="left: ${spot.x}; top: ${spot.y};"
        class="hotspot-pulse absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#3D3128] hover:bg-[#59483B] text-[#FAF7F2] border-2 border-[#FAF7F2] shadow-lg flex items-center justify-center transition transform hover:scale-110"
        title="${spot.title}"
      >
        <i class="ph-bold ph-plus text-xs"></i>
      </button>
    `).join('');
  }

  hideHotspotInfo();
  resetPanoramaPosition();
}

/**
 * Shows the hotspot details popup
 * @param {number} spotIdx 
 */
function showHotspotInfo(spotIdx) {
  if (!currentInspectProperty) return;
  const panoramas = currentInspectProperty.panoramas || [];
  const spot = panoramas[currentPanoramaIndex]?.hotspots?.[spotIdx];
  if (!spot) return;

  document.getElementById('hotspotTag').textContent = spot.tag;
  document.getElementById('hotspotTitle').textContent = spot.title;
  document.getElementById('hotspotDesc').textContent = spot.desc;
  document.getElementById('hotspotInfoCard').classList.remove('hidden');
}

/**
 * Hides the hotspot details popup
 */
function hideHotspotInfo() {
  const card = document.getElementById('hotspotInfoCard');
  if (card) card.classList.add('hidden');
}

/**
 * Initializes mouse and touch drag gesture handlers for the 360 viewer
 */
function initPanoramaControls() {
  const viewport = document.getElementById('panoramaViewport');
  const strip = document.getElementById('panoramaStrip');
  if (!viewport || !strip) return;

  const startDrag = clientX => {
    stopAutoPan();
    isDraggingPano = true;
    dragStartX = clientX;
    dragStartOffset = panOffsetPercent;
    strip.classList.remove('smooth-reset');
  };

  const onDrag = clientX => {
    if (!isDraggingPano) return;
    const deltaPercent = ((clientX - dragStartX) / (viewport.offsetWidth || 600)) * 45;
    panOffsetPercent = Math.max(-56, Math.min(0, dragStartOffset + deltaPercent));
    strip.style.transform = `translateX(${panOffsetPercent}%)`;
  };

  const endDrag = () => { isDraggingPano = false; };

  viewport.addEventListener('mousedown', e => startDrag(e.clientX));
  window.addEventListener('mousemove', e => onDrag(e.clientX));
  window.addEventListener('mouseup', endDrag);

  viewport.addEventListener('touchstart', e => {
    if (e.touches.length === 1) startDrag(e.touches[0].clientX);
  }, { passive: true });
  viewport.addEventListener('touchmove', e => {
    if (e.touches.length === 1) onDrag(e.touches[0].clientX);
  }, { passive: true });
  viewport.addEventListener('touchend', endDrag);
}

/**
 * Centers the panorama strip
 */
function resetPanoramaPosition() {
  const strip = document.getElementById('panoramaStrip');
  if (!strip) return;
  strip.classList.add('smooth-reset');
  panOffsetPercent = -22;
  strip.style.transform = `translateX(${panOffsetPercent}%)`;
}

/**
 * Starts or stops automated horizontal camera panning
 */
function toggleAutoPan() {
  if (autoPanInterval) {
    stopAutoPan();
  } else {
    const strip = document.getElementById('panoramaStrip');
    if (!strip) return;
    strip.classList.remove('smooth-reset');
    document.getElementById('autoPanText').textContent = 'Pause';
    document.getElementById('autoPanIcon').className = 'ph-fill ph-pause-circle text-[#E6CFC4] text-sm';
    let dir = -1;
    autoPanInterval = setInterval(() => {
      panOffsetPercent += dir * 0.18;
      if (panOffsetPercent <= -54) dir = 1;
      if (panOffsetPercent >= -2) dir = -1;
      strip.style.transform = `translateX(${panOffsetPercent}%)`;
    }, 20);
  }
}

/**
 * Stops auto-pan interval
 */
function stopAutoPan() {
  if (autoPanInterval) {
    clearInterval(autoPanInterval);
    autoPanInterval = null;
  }
  const btnText = document.getElementById('autoPanText');
  const btnIcon = document.getElementById('autoPanIcon');
  if (btnText) btnText.textContent = 'Auto-Rotate';
  if (btnIcon) btnIcon.className = 'ph-fill ph-play-circle text-[#E5DDD0] text-sm';
}

/**
 * Interactively highlights a blueprint zone in the SVG and updates specs
 * @param {string} zoneKey ('bed' | 'study' | 'washroom' | 'balcony')
 */
function selectFloorZone(zoneKey) {
  const specs = window.FLOOR_ZONE_SPECS || {};
  const spec = specs[zoneKey];
  if (!spec) return;

  document.getElementById('zoneSpecTitle').textContent = spec.title;
  document.getElementById('zoneSpecDesc').textContent = spec.desc;

  ['bed', 'study', 'washroom', 'balcony'].forEach(key => {
    const el = document.getElementById(`zone-${key}`);
    if (el) el.setAttribute('stroke-width', key === zoneKey ? '4' : '2');
  });
}

/**
 * Seamlessly transitions from inspection modal to booking modal
 * @param {string} mode ('visit' | 'book')
 */
function openBookingFromInspection(mode) {
  if (!currentInspectProperty) return;
  const propId = currentInspectProperty.id;
  closeInspectionModal();
  if (window.openBookingModal) window.openBookingModal(propId, mode);
}

// Expose globally
window.openInspectionModal = openInspectionModal;
window.closeInspectionModal = closeInspectionModal;
window.switchInspectTab = switchInspectTab;
window.switchPanoramaAngle = switchPanoramaAngle;
window.showHotspotInfo = showHotspotInfo;
window.hideHotspotInfo = hideHotspotInfo;
window.initPanoramaControls = initPanoramaControls;
window.resetPanoramaPosition = resetPanoramaPosition;
window.toggleAutoPan = toggleAutoPan;
window.stopAutoPan = stopAutoPan;
window.selectFloorZone = selectFloorZone;
window.openBookingFromInspection = openBookingFromInspection;
