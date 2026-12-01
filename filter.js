/**
 * Haven Living — Multi-Filter & Search Engine
 * Phase 4: Search, Multi-Filter & Sort Engine
 * 
 * Handles real-time search queries by name or location, locality hubs around LPU,
 * Boys PG & Girls PG category filters, Single/Double/Triple sharing, price range sliders,
 * AC / Non-AC, Food Included, Wi-Fi, Attached Bathroom, Furnished/Unfurnished, Parking,
 * Laundry, Power Backup, and full sorting logic (Lowest Price, Highest Price, Newest Listing).
 */

// Global Filter State
const filterState = {
  search: '',
  hub: 'All',
  distance: 'all',
  sharing: 'all',
  minBudget: 0,
  maxBudget: 18000,
  gender: 'all',          // 'all' | 'Boys PG' | 'Girls PG'
  acType: 'all',          // 'all' | 'ac' | 'non_ac'
  foodOnly: false,        // Food / Mess included
  wifiOnly: false,        // High-Speed Wi-Fi
  attachedBathOnly: false,// Attached Bathroom
  furnishedStatus: 'all', // 'all' | 'Furnished' | 'Unfurnished'
  parkingOnly: false,     // Parking
  laundryOnly: false,     // Laundry Facility
  powerBackupOnly: false, // Power Backup / Full DG
  rating4Only: false,     // Rating 4.0+
  noCurfewOnly: false,    // Open 24 Hours
  savedOnly: false,       // Shortlist only
  sortBy: 'recommended'   // 'recommended' | 'price_asc' | 'price_desc' | 'newest' | 'distance_asc'
};

window.filterState = filterState;

let searchDebounceTimer = null;

/**
 * Debounced search input handler for real-time responsiveness
 */
function debouncedSearchInput(val) {
  if (typeof val === 'string') {
    filterState.search = val.trim().toLowerCase();
    // Synchronize both search inputs if both exist
    const drawerInput = document.getElementById('drawerSearchInput');
    const heroInput = document.getElementById('heroSearchInput');
    if (drawerInput && drawerInput.value !== val) drawerInput.value = val;
    if (heroInput && heroInput.value !== val) heroInput.value = val;
  }
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => applyFilters(), 120);
}

/**
 * Handles changes to the 3-segment hero search pill
 */
function handlePillChange() {
  const locEl = document.getElementById('pillLocalitySelect');
  const distEl = document.getElementById('pillDistanceSelect');
  const shareEl = document.getElementById('pillSharingSelect');

  if (locEl) filterState.hub = locEl.value;
  if (distEl) filterState.distance = distEl.value;
  if (shareEl) filterState.sharing = shareEl.value;

  applyFilters();
}

/**
 * Handles monthly budget range slider movement
 * @param {number|string} val
 */
function handleBudgetChange(val) {
  filterState.maxBudget = Number(val);
  const displayEl = document.getElementById('budgetDisplay');
  if (displayEl) {
    displayEl.textContent = val >= 18000 ? '₹18,000+/mo' : `${window.formatINR ? window.formatINR(val) : '₹' + val}/mo`;
  }
  applyFilters();
}

/**
 * Sets gender / occupancy category filter ('all' | 'Boys PG' | 'Girls PG')
 * @param {string} val
 */
function setGenderFilter(val) {
  // Normalize input
  if (val === 'Boys' || val === 'Boys PG') val = 'Boys PG';
  else if (val === 'Girls' || val === 'Girls PG') val = 'Girls PG';
  else val = 'all';

  filterState.gender = val;

  // Update category buttons in drawer
  document.querySelectorAll('.gender-pill').forEach(btn => {
    const btnVal = btn.dataset.gender;
    const isMatch = (btnVal === val) || 
                    (val === 'Boys PG' && btnVal === 'Boys') || 
                    (val === 'Girls PG' && btnVal === 'Girls') ||
                    (val === 'all' && btnVal === 'all');
    btn.className = isMatch
      ? 'gender-pill py-2.5 rounded-xl text-xs font-bold border bg-[#3D3128] text-[#FAF7F2] border-[#3D3128] transition shadow-2xs'
      : 'gender-pill py-2.5 rounded-xl text-xs font-semibold border border-[#E5DDD0] bg-[#FAF7F2] text-[#59483B] hover:bg-[#F2ECE3] transition';
  });

  // Update quick category tabs on the main page if present
  document.querySelectorAll('.quick-cat-tab').forEach(btn => {
    const tabVal = btn.dataset.category;
    const isMatch = (tabVal === val) || 
                    (val === 'Boys PG' && tabVal === 'Boys') || 
                    (val === 'Girls PG' && tabVal === 'Girls') ||
                    (val === 'all' && tabVal === 'all');
    if (isMatch) {
      btn.className = 'quick-cat-tab px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold bg-[#3D3128] text-[#FAF7F2] shadow-2xs transition';
    } else {
      btn.className = 'quick-cat-tab px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#FFFDF9] hover:bg-[#F2ECE3] border border-[#D5C9B8] text-[#59483B] transition';
    }
  });

  applyFilters();
}

/**
 * Sets AC / Non-AC filter ('all' | 'ac' | 'non_ac')
 * @param {string} val
 */
function setAcFilter(val) {
  filterState.acType = val;
  document.querySelectorAll('.ac-filter-btn').forEach(btn => {
    const isMatch = btn.dataset.ac === val;
    btn.className = isMatch
      ? 'ac-filter-btn py-2 px-3 rounded-xl text-xs font-bold bg-[#3D3128] text-[#FAF7F2] border border-[#3D3128] transition'
      : 'ac-filter-btn py-2 px-3 rounded-xl text-xs font-semibold bg-[#FAF7F2] text-[#59483B] border border-[#E5DDD0] hover:bg-[#F2ECE3] transition';
  });
  applyFilters();
}

/**
 * Sets Furnished / Unfurnished filter ('all' | 'Furnished' | 'Unfurnished')
 * @param {string} val
 */
function setFurnishedFilter(val) {
  filterState.furnishedStatus = val;
  document.querySelectorAll('.furnished-filter-btn').forEach(btn => {
    const isMatch = btn.dataset.furnished === val;
    btn.className = isMatch
      ? 'furnished-filter-btn py-2 px-3 rounded-xl text-xs font-bold bg-[#3D3128] text-[#FAF7F2] border border-[#3D3128] transition'
      : 'furnished-filter-btn py-2 px-3 rounded-xl text-xs font-semibold bg-[#FAF7F2] text-[#59483B] border border-[#E5DDD0] hover:bg-[#F2ECE3] transition';
  });
  applyFilters();
}

/**
 * Handles sort selector changes
 * @param {string} val ('recommended' | 'price_asc' | 'price_desc' | 'newest' | 'distance_asc')
 */
function handleSortChange(val) {
  filterState.sortBy = val;
  applyFilters();
}

/**
 * Resets all filter controls and state to factory defaults
 */
function resetAllFilters() {
  filterState.search = '';
  filterState.hub = 'All';
  filterState.distance = 'all';
  filterState.sharing = 'all';
  filterState.minBudget = 0;
  filterState.maxBudget = 18000;
  filterState.gender = 'all';
  filterState.acType = 'all';
  filterState.foodOnly = false;
  filterState.wifiOnly = false;
  filterState.attachedBathOnly = false;
  filterState.furnishedStatus = 'all';
  filterState.parkingOnly = false;
  filterState.laundryOnly = false;
  filterState.powerBackupOnly = false;
  filterState.rating4Only = false;
  filterState.noCurfewOnly = false;
  filterState.savedOnly = false;
  filterState.sortBy = 'recommended';

  const localitySelect = document.getElementById('pillLocalitySelect');
  if (localitySelect) localitySelect.value = 'All';

  const distanceSelect = document.getElementById('pillDistanceSelect');
  if (distanceSelect) distanceSelect.value = 'all';

  const sharingSelect = document.getElementById('pillSharingSelect');
  if (sharingSelect) sharingSelect.value = 'all';

  const drawerSearch = document.getElementById('drawerSearchInput');
  if (drawerSearch) drawerSearch.value = '';

  const heroSearch = document.getElementById('heroSearchInput');
  if (heroSearch) heroSearch.value = '';

  const minBudgetSelect = document.getElementById('minBudgetSelect');
  if (minBudgetSelect) minBudgetSelect.value = '0';

  const budgetSlider = document.getElementById('budgetSlider');
  if (budgetSlider) budgetSlider.value = 18000;

  const budgetDisplay = document.getElementById('budgetDisplay');
  if (budgetDisplay) budgetDisplay.textContent = '₹18,000+/mo';

  const toggles = [
    'filterAcToggle', 'filterFoodToggle', 'filterWifiToggle',
    'filterBathToggle', 'filterLaundryToggle', 'filterParkingToggle',
    'filterPowerBackupToggle', 'filterRating4Toggle', 'noCurfewToggle', 'savedOnlyToggle'
  ];
  toggles.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = 'recommended';

  setGenderFilter('all');
  setAcFilter('all');
  setFurnishedFilter('all');
}

/**
 * Executes the multi-parameter filtering pipeline and sorts the results
 */
function applyFilters() {
  const drawerSearch = document.getElementById('drawerSearchInput');
  const heroSearch = document.getElementById('heroSearchInput');
  if (drawerSearch && drawerSearch.value) {
    filterState.search = drawerSearch.value.trim().toLowerCase();
  } else if (heroSearch && heroSearch.value) {
    filterState.search = heroSearch.value.trim().toLowerCase();
  } else {
    filterState.search = (filterState.search || '').trim().toLowerCase();
  }

  const minBudgetSelect = document.getElementById('minBudgetSelect');
  if (minBudgetSelect) filterState.minBudget = Number(minBudgetSelect.value || 0);

  // Sync checkboxes
  const foodToggle = document.getElementById('filterFoodToggle');
  if (foodToggle) filterState.foodOnly = foodToggle.checked;

  const wifiToggle = document.getElementById('filterWifiToggle');
  if (wifiToggle) filterState.wifiOnly = wifiToggle.checked;

  const bathToggle = document.getElementById('filterBathToggle');
  if (bathToggle) filterState.attachedBathOnly = bathToggle.checked;

  const laundryToggle = document.getElementById('filterLaundryToggle');
  if (laundryToggle) filterState.laundryOnly = laundryToggle.checked;

  const parkingToggle = document.getElementById('filterParkingToggle');
  if (parkingToggle) filterState.parkingOnly = parkingToggle.checked;

  const powerBackupToggle = document.getElementById('filterPowerBackupToggle');
  if (powerBackupToggle) filterState.powerBackupOnly = powerBackupToggle.checked;

  const rating4Toggle = document.getElementById('filterRating4Toggle');
  if (rating4Toggle) filterState.rating4Only = rating4Toggle.checked;

  const noCurfewToggle = document.getElementById('noCurfewToggle');
  if (noCurfewToggle) filterState.noCurfewOnly = noCurfewToggle.checked;

  const savedOnlyToggle = document.getElementById('savedOnlyToggle');
  if (savedOnlyToggle) filterState.savedOnly = savedOnlyToggle.checked;

  const propertiesList = window.PROPERTIES || [];
  const savedIds = window.savedPropertyIds || new Set();

  let filtered = propertiesList.filter(prop => {
    // 1. Search filter: Matches PG name, location, neighborhood, or hub
    if (filterState.search) {
      const q = filterState.search;
      const haystack = `${prop.name} ${prop.neighborhood} ${prop.nearestCampus} ${prop.hub} ${prop.occupancy}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    // 2. Hub / Location filter
    if (filterState.hub && filterState.hub !== 'All') {
      if (prop.hub !== filterState.hub) return false;
    }

    // 3. Distance filter
    if (filterState.distance && filterState.distance !== 'all') {
      if (prop.distanceKm > parseFloat(filterState.distance)) return false;
    }

    // 4. Room sharing filter
    if (filterState.sharing && filterState.sharing !== 'all') {
      if (!prop.sharingOptions || !prop.sharingOptions.includes(filterState.sharing)) return false;
    }

    // 5. Price range filter
    if (prop.monthlyRent > 0 && prop.monthlyRent < filterState.minBudget) return false;
    if (prop.monthlyRent > filterState.maxBudget) return false;

    // 6. Gender / Category filter (Strictly Boys PG or Girls PG)
    if (filterState.gender && filterState.gender !== 'all') {
      const target = filterState.gender.toLowerCase();
      const occ = (prop.occupancy || '').toLowerCase();
      if (target.includes('boy') && !occ.includes('boy')) return false;
      if (target.includes('girl') && !occ.includes('girl')) return false;
    }

    // 7. AC / Non-AC filter
    if (filterState.acType === 'ac') {
      const isAC = prop.hasAC || (prop.amenities || []).some(a => a.toLowerCase().includes('ac') && !a.toLowerCase().includes('non-ac'));
      if (!isAC) return false;
    } else if (filterState.acType === 'non_ac') {
      const isNonAC = (prop.hasAC === false) || (prop.amenities || []).some(a => a.toLowerCase().includes('non-ac') || a.toLowerCase().includes('cooler'));
      if (!isNonAC) return false;
    }

    // 8. Food Included
    if (filterState.foodOnly) {
      const hasFood = prop.hasFood || (prop.amenities || []).some(a => {
        const l = a.toLowerCase();
        return l.includes('mess') || l.includes('meal') || l.includes('food');
      });
      if (!hasFood) return false;
    }

    // 9. Wi-Fi
    if (filterState.wifiOnly) {
      const hasWifi = prop.hasWifi || (prop.amenities || []).some(a => a.toLowerCase().includes('wi-fi') || a.toLowerCase().includes('wifi'));
      if (!hasWifi) return false;
    }

    // 10. Attached Bathroom
    if (filterState.attachedBathOnly) {
      const hasBath = prop.hasAttachedBath || (prop.amenities || []).some(a => a.toLowerCase().includes('bath') || a.toLowerCase().includes('washroom'));
      if (!hasBath) return false;
    }

    // 11. Furnished / Unfurnished
    if (filterState.furnishedStatus === 'Furnished') {
      if (prop.furnishedStatus === 'Unfurnished') return false;
    } else if (filterState.furnishedStatus === 'Unfurnished') {
      if (prop.furnishedStatus === 'Furnished') return false;
    }

    // 12. Parking
    if (filterState.parkingOnly) {
      const hasPark = prop.hasParking || (prop.amenities || []).some(a => a.toLowerCase().includes('parking'));
      if (!hasPark) return false;
    }

    // 13. Laundry
    if (filterState.laundryOnly) {
      const hasLaundry = prop.hasLaundry || (prop.amenities || []).some(a => a.toLowerCase().includes('laundry'));
      if (!hasLaundry) return false;
    }

    // 14. Power Backup
    if (filterState.powerBackupOnly) {
      const hasPower = prop.hasPowerBackup || (prop.amenities || []).some(a => a.toLowerCase().includes('dg') || a.toLowerCase().includes('backup') || a.toLowerCase().includes('power'));
      if (!hasPower) return false;
    }

    // 15. Rating 4.0+
    if (filterState.rating4Only && prop.rating < 4.0) return false;

    // 16. Open 24h
    if (filterState.noCurfewOnly && !prop.noCurfew) return false;

    // 17. Shortlist only
    if (filterState.savedOnly && !savedIds.has(prop.id)) return false;

    return true;
  });

  // Sorting
  if (filterState.sortBy === 'recommended') {
    filtered.sort((a, b) => b.rating - a.rating || (b.reviewsCount || 0) - (a.reviewsCount || 0));
  } else if (filterState.sortBy === 'price_asc') {
    filtered.sort((a, b) => a.monthlyRent - b.monthlyRent);
  } else if (filterState.sortBy === 'price_desc') {
    filtered.sort((a, b) => b.monthlyRent - a.monthlyRent);
  } else if (filterState.sortBy === 'newest') {
    // Sort newly created demonstration properties first
    filtered.sort((a, b) => (b.id.startsWith('lpu-pg-') ? 1 : 0) - (a.id.startsWith('lpu-pg-') ? 1 : 0) || b.id.localeCompare(a.id));
  } else if (filterState.sortBy === 'distance_asc') {
    filtered.sort((a, b) => a.distanceKm - b.distanceKm);
  }

  if (window.updateFilterIndicators) window.updateFilterIndicators(filtered.length);
  if (window.renderPropertyCards) window.renderPropertyCards(filtered);
}

/**
 * Slide-over drawer controls
 */
function openRefineDrawer() {
  const backdrop = document.getElementById('refineDrawerBackdrop');
  const drawer = document.getElementById('refineDrawer');
  if (backdrop) backdrop.classList.remove('hidden');
  if (drawer) drawer.classList.remove('translate-x-full');
  document.body.style.overflow = 'hidden';
}

function closeRefineDrawer() {
  const backdrop = document.getElementById('refineDrawerBackdrop');
  const drawer = document.getElementById('refineDrawer');
  if (backdrop) backdrop.classList.add('hidden');
  if (drawer) drawer.classList.add('translate-x-full');
  document.body.style.overflow = '';
}

// Expose globally
window.debouncedSearchInput = debouncedSearchInput;
window.handlePillChange = handlePillChange;
window.handleBudgetChange = handleBudgetChange;
window.setGenderFilter = setGenderFilter;
window.setAcFilter = setAcFilter;
window.setFurnishedFilter = setFurnishedFilter;
window.handleSortChange = handleSortChange;
window.resetAllFilters = resetAllFilters;
window.applyFilters = applyFilters;
window.openRefineDrawer = openRefineDrawer;
window.closeRefineDrawer = closeRefineDrawer;
