/**
 * Haven Living — Dynamic Card Renderer Module
 * Phase 3: Structured Data & Card Rendering
 * 
 * Injects responsive, F-pattern scannable property cards into the DOM.
 * Fully compliant with Boys PG & Girls PG categories, transparent pricing,
 * verified/demo badges, and View Details & Contact / Enquiry buttons.
 */

/**
 * Currency formatter for Indian Rupees
 * @param {number|string} amount
 * @returns {string}
 */
function formatINR(amount) {
  if (!amount || Number(amount) <= 0) return 'Unverified';
  return '₹' + Number(amount).toLocaleString('en-IN');
}

/**
 * Renders the property list into #propertyGrid or toggles #emptyState
 * @param {Array} list
 */
function renderPropertyCards(list) {
  const grid = document.getElementById('propertyGrid');
  const emptyState = document.getElementById('emptyState');
  if (!grid) return;

  if (!list || list.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  const savedIds = window.savedPropertyIds || new Set();

  grid.innerHTML = list.map(prop => {
    const isSaved = savedIds.has(prop.id);
    const isGirls = prop.occupancy && prop.occupancy.includes('Girl');

    // Key amenities badges
    const displayAmenities = (prop.amenities || []).slice(0, 4);
    const extraCount = (prop.amenities || []).length - displayAmenities.length;
    const amenitiesHTML = displayAmenities
      .map(item => `<span class="px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E5DDD0] text-[#59483B] text-[11px] font-medium whitespace-nowrap">${item}</span>`)
      .join('') +
      (extraCount > 0 ? `<span class="px-2.5 py-1 rounded-lg bg-[#F2ECE3] text-[#3D3128] text-[11px] font-bold">+${extraCount} more</span>` : '');

    // Sharing pricing breakdown text
    let sharingPriceSnippet = '';
    if (prop.pricingBySharing) {
      const parts = [];
      if (prop.pricingBySharing.Single) parts.push(`Single: ₹${prop.pricingBySharing.Single.toLocaleString('en-IN')}`);
      if (prop.pricingBySharing.Double) parts.push(`Double: ₹${prop.pricingBySharing.Double.toLocaleString('en-IN')}`);
      if (prop.pricingBySharing.Triple) parts.push(`Triple: ₹${prop.pricingBySharing.Triple.toLocaleString('en-IN')}`);
      if (parts.length > 0) {
        sharingPriceSnippet = `<div class="text-[11px] font-medium text-[#8C7E6E] mt-1 truncate" title="${parts.join(' • ')}">${parts.join(' • ')}</div>`;
      }
    }

    return `
      <article class="bg-[#FFFDF9] rounded-3xl border border-[#E5DDD0] hover:border-[#C7B9A5] shadow-2xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col group">
        
        <!-- 16:10 Image Header -->
        <div class="relative aspect-[16/10] bg-[#EAE0D2] overflow-hidden">
          <img
            src="${prop.coverImage}"
            alt="${prop.name}"
            loading="lazy"
            onerror="this.src='https://placehold.co/800x500/EAE0D2/3D3128?text=${encodeURIComponent(prop.name)}'"
            class="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#261E18]/50 via-transparent to-transparent"></div>

          <!-- Top-Left: Verification Status / Demo Badge -->
          <div class="absolute top-3.5 left-3.5 flex items-center gap-1.5 flex-wrap">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${prop.isDemo ? 'bg-[#F2ECE3]/95 text-[#59483B] border border-[#D5C9B8]' : 'bg-[#F1F4EF]/95 text-[#4F614A] border border-[#D3DDD0]'} text-[11px] font-bold backdrop-blur-xs shadow-2xs">
              <i class="ph-fill ph-seal-check text-xs text-[#4F614A]"></i>
              <span>${prop.verificationStatus || (prop.isDemo ? 'Demo Listing' : 'Verified')}</span>
            </span>
          </div>

          <!-- Top-Right: Shortlist Heart -->
          <button
            onclick="toggleSaveProperty('${prop.id}')"
            class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FFFDF9]/95 hover:bg-[#FFFDF9] border border-[#E5DDD0] flex items-center justify-center shadow-2xs transition"
            aria-label="Shortlist ${prop.name}"
          >
            <i class="${isSaved ? 'ph-fill text-[#9E6248]' : 'ph text-[#59483B]'} ph-heart text-lg"></i>
          </button>

          <!-- Bottom: Category Badge & Sharing Pills -->
          <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <!-- Prominent Category Badge -->
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold backdrop-blur-md shadow-2xs ${
              isGirls 
                ? 'bg-[#F8F0EC]/95 text-[#9E6248] border border-[#E6CFC4]' 
                : 'bg-[#F1F4EF]/95 text-[#3E4D3A] border border-[#D3DDD0]'
            }">
              <i class="${isGirls ? 'ph-bold ph-gender-female text-sm' : 'ph-bold ph-gender-male text-sm'}"></i>
              <span>${prop.occupancy}</span>
            </span>

            <!-- Sharing Type Micro-Pill -->
            <span class="px-2.5 py-1 rounded-full bg-[#3D3128]/85 backdrop-blur-md text-[#FAF7F2] text-[11px] font-semibold">
              ${prop.sharingOptions.join(' / ')}
            </span>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div class="space-y-3">
            
            <!-- Line 1: Property Title + Rating -->
            <div>
              <div class="flex items-start justify-between gap-2">
                <h3 class="text-base sm:text-lg font-extrabold text-[#3D3128] leading-snug group-hover:text-[#4F614A] transition-colors">
                  ${prop.name}
                </h3>
                <a
                  href="${prop.mapsUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open location in Google Maps"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F2ECE3] hover:bg-[#EAE0D2] text-[#3D3128] text-xs font-extrabold shrink-0 transition"
                >
                  <i class="ph-fill ph-star text-[#9E6248]"></i>
                  <span>${Number(prop.rating || 4.5).toFixed(1)}</span>
                  <span class="text-[11px] font-medium text-[#8C7E6E]">(${prop.reviewsCount || 20})</span>
                </a>
              </div>

              <!-- Line 2: Location & Distance -->
              <p class="text-xs text-[#8C7E6E] mt-1 flex items-center gap-1.5">
                <i class="ph-fill ph-map-pin text-[#4F614A] shrink-0"></i>
                <span class="truncate"><strong class="text-[#3D3128]">${prop.hub}</strong> • <span class="text-[#59483B]">${prop.distanceKm} km from ${prop.nearestCampus}</span></span>
              </p>
            </div>

            <!-- Price & Rent Highlight Box -->
            <div class="bg-[#F2ECE3] rounded-2xl border border-[#E5DDD0] p-3">
              <div class="flex items-baseline justify-between gap-2">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#8C7E6E] block">Monthly Rent</span>
                  <div class="flex items-baseline gap-1 mt-0.5">
                    <span class="text-lg font-extrabold text-[#3D3128]">${formatINR(prop.monthlyRent)}</span>
                    <span class="text-xs text-[#8C7E6E]">/month</span>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#8C7E6E] block">Curfew</span>
                  <span class="text-xs font-extrabold ${prop.noCurfew ? 'text-[#4F614A]' : 'text-[#9E6248]'}">${prop.curfew}</span>
                </div>
              </div>
              ${sharingPriceSnippet}
            </div>

            <!-- Available Facilities Chips -->
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${amenitiesHTML}
            </div>
          </div>

          <!-- Dual Required CTAs: View Details & Contact / Enquiry -->
          <div class="pt-3 border-t border-[#E5DDD0] grid grid-cols-2 gap-2.5">
            <button
              onclick="openInspectionModal('${prop.id}', '360')"
              class="py-2.5 px-3 rounded-xl bg-[#F2ECE3] hover:bg-[#EAE0D2] border border-[#D5C9B8] text-[#3D3128] text-xs font-bold flex items-center justify-center gap-1.5 transition"
              title="Inspect 360° Room, 2D Floor Plan, Address and Rules"
            >
              <i class="ph-bold ph-eye text-sm text-[#59483B]"></i>
              <span>View Details</span>
            </button>

            <button
              onclick="openBookingModal('${prop.id}', 'book')"
              class="py-2.5 px-3 rounded-xl bg-[#3D3128] hover:bg-[#59483B] text-[#FAF7F2] text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs"
              title="Contact Owner or Send Booking Inquiry"
            >
              <i class="ph-bold ph-chat-circle-dots text-sm"></i>
              <span>Contact / Enquiry</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Updates UI counter pills and active search summary text
 * @param {number} count
 */
function updateFilterIndicators(count) {
  const resultsEl = document.getElementById('resultsCount');
  const drawerCountEl = document.getElementById('drawerMatchCount');
  if (resultsEl) resultsEl.textContent = count;
  if (drawerCountEl) drawerCountEl.textContent = count;

  const quickTotal = document.getElementById('quickTotalCount');
  if (quickTotal && window.PROPERTIES) quickTotal.textContent = window.PROPERTIES.length;

  const adminCountEl = document.getElementById('adminTotalRecordsCount');
  if (adminCountEl && window.PROPERTIES) adminCountEl.textContent = window.PROPERTIES.length;

  const filterState = window.filterState || {};

  let activeFiltersCount = 0;
  if (filterState.search) activeFiltersCount++;
  if (filterState.hub && filterState.hub !== 'All') activeFiltersCount++;
  if (filterState.distance && filterState.distance !== 'all') activeFiltersCount++;
  if (filterState.sharing && filterState.sharing !== 'all') activeFiltersCount++;
  if (filterState.minBudget > 0) activeFiltersCount++;
  if (filterState.maxBudget < 18000) activeFiltersCount++;
  if (filterState.gender && filterState.gender !== 'all') activeFiltersCount++;
  if (filterState.acType && filterState.acType !== 'all') activeFiltersCount++;
  if (filterState.foodOnly) activeFiltersCount++;
  if (filterState.wifiOnly) activeFiltersCount++;
  if (filterState.attachedBathOnly) activeFiltersCount++;
  if (filterState.furnishedStatus && filterState.furnishedStatus !== 'all') activeFiltersCount++;
  if (filterState.parkingOnly) activeFiltersCount++;
  if (filterState.laundryOnly) activeFiltersCount++;
  if (filterState.powerBackupOnly) activeFiltersCount++;
  if (filterState.rating4Only) activeFiltersCount++;
  if (filterState.noCurfewOnly) activeFiltersCount++;
  if (filterState.savedOnly) activeFiltersCount++;

  const countPill = document.getElementById('drawerFilterCountPill');
  if (countPill) {
    if (activeFiltersCount > 0) {
      countPill.textContent = activeFiltersCount;
      countPill.classList.remove('hidden');
    } else {
      countPill.classList.add('hidden');
    }
  }

  const resetBtn = document.getElementById('quickResetBtn');
  if (resetBtn) {
    if (activeFiltersCount > 0) resetBtn.classList.remove('hidden');
    else resetBtn.classList.add('hidden');
  }

  const summaryEl = document.getElementById('activeFilterSummary');
  if (summaryEl) {
    const parts = [];
    if (filterState.gender && filterState.gender !== 'all') {
      parts.push(filterState.gender);
    }
    parts.push(filterState.hub === 'All' ? 'All LPU locations' : filterState.hub);
    if (filterState.distance && filterState.distance !== 'all') parts.push(`≤ ${filterState.distance} km`);
    if (filterState.sharing && filterState.sharing !== 'all') parts.push(`${filterState.sharing} Sharing`);
    if (filterState.acType && filterState.acType !== 'all') parts.push(filterState.acType === 'ac' ? 'AC Rooms' : 'Non-AC');
    if (filterState.foodOnly) parts.push('Food Included');
    if (filterState.attachedBathOnly) parts.push('Attached Bath');
    if (filterState.powerBackupOnly) parts.push('Power Backup');

    parts.push(`Budget ${filterState.minBudget > 0 ? formatINR(filterState.minBudget) + '–' : 'up to '}${formatINR(filterState.maxBudget)}${filterState.maxBudget >= 18000 ? '+' : ''}/mo`);
    summaryEl.textContent = parts.join(' • ');
  }
}

// Expose globally
window.formatINR = formatINR;
window.renderPropertyCards = renderPropertyCards;
window.updateFilterIndicators = updateFilterIndicators;
