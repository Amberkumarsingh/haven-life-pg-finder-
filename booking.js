/**
 * Haven Living — Booking Form, Persistence & Visits Manager
 * Phase 6: Booking Form, Persistence & Docs
 * 
 * Handles visit scheduling validation, unique booking reference IDs,
 * localStorage shortlist and visit persistence, and the Saved & Visits modal.
 */

// Shortlisted property IDs Set
const savedPropertyIds = new Set(['lpu-sardar-apt']);
let scheduledVisits = [];
let activeSavedVisitsTab = 'shortlist';
let currentBookingProperty = null;
let currentBookingMode = 'visit';

window.savedPropertyIds = savedPropertyIds;
window.scheduledVisits = scheduledVisits;

/**
 * Generates an isolated localStorage key for the currently authenticated user
 * @param {string} prefix
 * @returns {string}
 */
function getUserDataKey(prefix) {
  const user = window.currentUser;
  if (!user || !user.email) return `${prefix}_guest`;
  const safeId = user.email.toLowerCase().replace(/[^a-z0-9]/g, '_');
  return `${prefix}_${safeId}`;
}

/**
 * Load persisted shortlist & visits from localStorage for the active user account
 */
function loadPersistedData() {
  savedPropertyIds.clear();
  scheduledVisits = [];

  const userKey = getUserDataKey('bunk_brew_shortlist');
  const visitsKey = getUserDataKey('bunk_brew_visits');

  try {
    let storedSaved = localStorage.getItem(userKey);
    // Backward compatibility for legacy single-key storage if user is guest or first run
    if (!storedSaved && userKey === 'bunk_brew_shortlist_guest') {
      storedSaved = localStorage.getItem('bunk_brew_shortlist');
    }
    if (storedSaved) {
      const arr = JSON.parse(storedSaved);
      if (Array.isArray(arr)) {
        arr.forEach(id => savedPropertyIds.add(id));
      }
    }
  } catch (e) {
    console.warn('Could not load shortlist from localStorage', e);
  }

  try {
    let storedVisits = localStorage.getItem(visitsKey);
    if (!storedVisits && visitsKey === 'bunk_brew_visits_guest') {
      storedVisits = localStorage.getItem('bunk_brew_visits');
    }
    if (storedVisits) {
      const arr = JSON.parse(storedVisits);
      if (Array.isArray(arr)) {
        scheduledVisits = arr;
        window.scheduledVisits = arr;
      }
    }
  } catch (e) {
    console.warn('Could not load visits from localStorage', e);
  }
}

/**
 * Save shortlist to localStorage for the active user account
 */
function persistShortlist() {
  try {
    const userKey = getUserDataKey('bunk_brew_shortlist');
    localStorage.setItem(userKey, JSON.stringify([...savedPropertyIds]));
  } catch (e) {}
}

/**
 * Save scheduled visits to localStorage for the active user account
 */
function persistVisits() {
  try {
    const userKey = getUserDataKey('bunk_brew_visits');
    localStorage.setItem(userKey, JSON.stringify(scheduledVisits));
  } catch (e) {}
}

/**
 * Switches data context when account changes (login, switch, logout)
 */
function switchUserAccountData() {
  loadPersistedData();
  updateActivityBadges();
  renderSavedAndVisitsContent();
  if (window.applyFilters) window.applyFilters();
}

/**
 * Toggles a property in the user's shortlist
 * @param {string} propId 
 */
function toggleSaveProperty(propId) {
  if (savedPropertyIds.has(propId)) {
    savedPropertyIds.delete(propId);
    if (window.cloudStore) window.cloudStore.removeShortlistItem(propId);
    if (window.showToast) window.showToast('Removed from shortlist');
  } else {
    savedPropertyIds.add(propId);
    if (window.cloudStore) window.cloudStore.saveShortlistItem(propId);
    if (window.showToast) window.showToast('Saved to shortlist');
  }
  persistShortlist();
  updateActivityBadges();
  if (window.applyFilters) window.applyFilters();
}

/**
 * Updates all badges showing shortlist and visits counts
 */
function updateActivityBadges() {
  const total = savedPropertyIds.size + scheduledVisits.length;
  const badge = document.getElementById('combinedActivityBadge');
  if (badge) badge.textContent = total;

  const shortCount = document.getElementById('svShortlistTabCount');
  if (shortCount) shortCount.textContent = savedPropertyIds.size;

  const visitsCount = document.getElementById('svVisitsTabCount');
  if (visitsCount) visitsCount.textContent = scheduledVisits.length;

  const dropShortlist = document.getElementById('dropShortlistCount');
  if (dropShortlist) dropShortlist.textContent = savedPropertyIds.size;

  const dropVisits = document.getElementById('dropVisitsCount');
  if (dropVisits) dropVisits.textContent = scheduledVisits.length;
}

/**
 * Opens the Saved & Visits modal
 * @param {string} initialTab ('shortlist' | 'visits')
 */
function openSavedAndVisitsModal(initialTab = 'shortlist') {
  switchSavedVisitsTab(initialTab);
  document.getElementById('savedVisitsModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the Saved & Visits modal
 */
function closeSavedAndVisitsModal() {
  document.getElementById('savedVisitsModal').classList.add('hidden');
  document.body.style.overflow = '';
}

/**
 * Switches tab inside Saved & Visits modal
 * @param {string} tab ('shortlist' | 'visits')
 */
function switchSavedVisitsTab(tab) {
  activeSavedVisitsTab = tab;
  const btnShort = document.getElementById('svTabShortlist');
  const btnVisits = document.getElementById('svTabVisits');

  if (tab === 'shortlist') {
    btnShort.className = 'py-2 px-3 rounded-xl text-xs font-bold bg-[#3D3128] text-[#FAF7F2] transition';
    btnVisits.className = 'py-2 px-3 rounded-xl text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition';
  } else {
    btnVisits.className = 'py-2 px-3 rounded-xl text-xs font-bold bg-[#3D3128] text-[#FAF7F2] transition';
    btnShort.className = 'py-2 px-3 rounded-xl text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition';
  }
  renderSavedAndVisitsContent();
}

/**
 * Renders content inside Saved & Visits modal
 */
function renderSavedAndVisitsContent() {
  const container = document.getElementById('savedVisitsContent');
  if (!container) return;
  updateActivityBadges();

  const propertiesList = window.PROPERTIES || [];

  if (activeSavedVisitsTab === 'shortlist') {
    const savedList = propertiesList.filter(p => savedPropertyIds.has(p.id));
    if (savedList.length === 0) {
      container.innerHTML = `
        <div class="text-center py-8">
          <i class="ph-duotone ph-heart text-4xl text-[#B8A996]"></i>
          <p class="text-sm font-bold text-[#3D3128] mt-2">No shortlisted stays yet</p>
          <p class="text-xs text-[#8C7E6E] mt-1">Tap the heart icon on any PG card to save it here.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = savedList.map(prop => `
      <div class="p-3.5 rounded-2xl bg-[#F2ECE3] border border-[#E5DDD0] flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h4 class="text-sm font-extrabold text-[#3D3128] truncate">${prop.name}</h4>
          <p class="text-xs text-[#59483B] mt-0.5">${prop.hub} • ${window.formatINR ? window.formatINR(prop.monthlyRent) : '₹' + prop.monthlyRent}/mo • ${prop.distanceKm} km</p>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="closeSavedAndVisitsModal(); openBookingModal('${prop.id}', 'visit');" class="px-3 py-1.5 rounded-lg bg-[#3D3128] text-[#FAF7F2] text-xs font-bold">
            Visit
          </button>
          <button onclick="toggleSaveProperty('${prop.id}'); renderSavedAndVisitsContent();" class="p-1.5 rounded-lg bg-[#FFFDF9] border border-[#D5C9B8] text-[#9E6248]" title="Remove">
            <i class="ph-bold ph-trash text-xs"></i>
          </button>
        </div>
      </div>
    `).join('');
  } else {
    if (scheduledVisits.length === 0) {
      container.innerHTML = `
        <div class="text-center py-8">
          <i class="ph-duotone ph-calendar-blank text-4xl text-[#B8A996]"></i>
          <p class="text-sm font-bold text-[#3D3128] mt-2">No scheduled visits yet</p>
          <p class="text-xs text-[#8C7E6E] mt-1">Click "Schedule Visit" on any property card to book a tour.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = scheduledVisits.map((item, idx) => `
      <div class="p-4 rounded-2xl bg-[#F2ECE3] border border-[#E5DDD0] space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="px-2 py-0.5 rounded bg-[#FFFDF9] border border-[#D5C9B8] text-[#59483B] font-mono text-[11px] font-bold">#${item.ref}</span>
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full bg-[#F1F4EF] text-[#3E4D3A] text-[11px] font-bold">${item.status}</span>
            <button onclick="cancelScheduledVisit(${idx})" class="text-[11px] font-bold text-[#9E6248] hover:underline">Cancel</button>
          </div>
        </div>
        <h4 class="text-sm font-extrabold text-[#3D3128]">${item.propertyName}</h4>
        <p class="text-xs text-[#59483B]">${item.medium} • <strong>${item.date} at ${item.timeSlot}</strong> (${item.sharing})</p>
      </div>
    `).join('');
  }
}

/**
 * Cancels a scheduled visit
 * @param {number} idx 
 */
function cancelScheduledVisit(idx) {
  const removed = scheduledVisits[idx];
  scheduledVisits.splice(idx, 1);
  persistVisits();
  if (removed && removed.ref && window.cloudStore) {
    window.cloudStore.deleteBookingVisit(removed.ref);
  }
  renderSavedAndVisitsContent();
  if (window.showToast) window.showToast('Visit cancelled');
}

/**
 * Opens Booking / Visit Scheduling Modal
 * @param {string} propId 
 * @param {string} mode ('visit' | 'book')
 */
function openBookingModal(propId, mode = 'visit') {
  const propertiesList = window.PROPERTIES || [];
  const prop = propertiesList.find(p => p.id === propId);
  if (!prop) return;
  currentBookingProperty = prop;

  document.getElementById('bookingPropertyTitle').textContent = prop.name;
  const phoneLink = document.getElementById('bookingPhoneLink');
  const phoneText = document.getElementById('bookingPhoneText');
  if (phoneLink && prop.phone) {
    phoneLink.href = `tel:${prop.phone.replace(/[^0-9+]/g, '')}`;
  }
  if (phoneText && prop.phone) {
    phoneText.textContent = prop.phone;
  }
  document.getElementById('bookingForm').classList.remove('hidden');
  document.getElementById('bookingSuccessView').classList.add('hidden');

  const authPrompt = document.getElementById('bookingAuthPrompt');
  const currentUser = window.currentUser;
  if (currentUser && currentUser.role === 'student') {
    authPrompt.classList.add('hidden');
    document.getElementById('studentName').value = currentUser.name || '';
    document.getElementById('studentRegNo').value = currentUser.regNo ? `${currentUser.regNo} • LPU Student` : '';
  } else {
    authPrompt.classList.remove('hidden');
  }

  document.getElementById('preferredSharing').innerHTML = prop.sharingOptions
    .map(opt => `<option value="${opt}">${opt} Sharing (${window.formatINR ? window.formatINR(prop.monthlyRent) : '₹' + prop.monthlyRent}/mo)</option>`)
    .join('');

  setBookingMode(mode);
  document.getElementById('bookingModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes Booking Modal
 */
function closeBookingModal() {
  document.getElementById('bookingModal').classList.add('hidden');
  document.body.style.overflow = '';
}

/**
 * Toggles request mode inside booking modal
 * @param {string} mode ('visit' | 'book')
 */
function setBookingMode(mode) {
  currentBookingMode = mode;
  const visitBtn = document.getElementById('modeVisitBtn');
  const bookBtn = document.getElementById('modeBookBtn');
  const visitMediumGroup = document.getElementById('visitMediumGroup');
  const submitText = document.getElementById('submitBookingBtnText');

  if (mode === 'visit') {
    visitBtn.className = 'py-2.5 px-3 rounded-lg text-xs font-bold bg-[#3D3128] text-[#FAF7F2] transition flex items-center justify-center gap-1.5';
    bookBtn.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition flex items-center justify-center gap-1.5';
    visitMediumGroup.classList.remove('hidden');
    submitText.textContent = 'Confirm Visit Schedule';
  } else {
    bookBtn.className = 'py-2.5 px-3 rounded-lg text-xs font-bold bg-[#3D3128] text-[#FAF7F2] transition flex items-center justify-center gap-1.5';
    visitBtn.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition flex items-center justify-center gap-1.5';
    visitMediumGroup.classList.add('hidden');
    submitText.textContent = 'Submit Room Booking Inquiry';
  }
}

/**
 * Validates and processes booking / visit scheduling form submission
 * @param {Event} e 
 */
function handleBookingSubmit(e) {
  e.preventDefault();
  if (!currentBookingProperty) return;

  const name = document.getElementById('studentName').value.trim();
  const sharing = document.getElementById('preferredSharing').value;
  const visitDate = document.getElementById('visitDate').value;
  const timeSlot = document.querySelector('input[name="timeSlot"]:checked')?.value || '10:00 AM';
  const visitMedium = document.querySelector('input[name="visitMedium"]:checked')?.value || 'In-Person Property Tour';
  const refCode = 'LPU-CS-' + Math.floor(1000 + Math.random() * 9000);

  const newEntry = {
    ref: refCode,
    propertyId: currentBookingProperty.id,
    propertyName: currentBookingProperty.name,
    type: currentBookingMode === 'visit' ? 'Visit' : 'Booking Inquiry',
    medium: currentBookingMode === 'visit' ? visitMedium : 'Direct Bed Hold',
    date: visitDate,
    timeSlot: timeSlot,
    sharing: sharing,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  scheduledVisits.unshift(newEntry);
  persistVisits();
  updateActivityBadges();
  if (window.cloudStore) window.cloudStore.saveBookingVisit(newEntry);

  document.getElementById('bookingForm').classList.add('hidden');
  document.getElementById('bookingSuccessView').classList.remove('hidden');

  document.getElementById('bookingRefBadge').textContent = `REF: #${refCode}`;
  document.getElementById('bookingSuccessSummary').textContent =
    `Hi ${name}, your ${newEntry.medium.toLowerCase()} at ${currentBookingProperty.name} (${currentBookingProperty.hub}) is confirmed.`;
  document.getElementById('confPropName').textContent = currentBookingProperty.name;
  document.getElementById('confDateTime').textContent = `${visitDate} • ${timeSlot}`;
  document.getElementById('confSharing').textContent = `${sharing} Sharing`;
}

// Initialize persistence on load
loadPersistedData();

// Expose globally
window.toggleSaveProperty = toggleSaveProperty;
window.updateActivityBadges = updateActivityBadges;
window.openSavedAndVisitsModal = openSavedAndVisitsModal;
window.closeSavedAndVisitsModal = closeSavedAndVisitsModal;
window.switchSavedVisitsTab = switchSavedVisitsTab;
window.renderSavedAndVisitsContent = renderSavedAndVisitsContent;
window.cancelScheduledVisit = cancelScheduledVisit;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;
window.setBookingMode = setBookingMode;
window.handleBookingSubmit = handleBookingSubmit;
window.switchUserAccountData = switchUserAccountData;
window.loadPersistedData = loadPersistedData;
