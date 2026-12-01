/**
 * Haven Living — Main Application Coordinator
 * Phase 4 & Master App Controller
 * 
 * Orchestrates DOM lifecycle, dual-role authentication (Student & Owner),
 * Owner property publishing CRUD, AI Accommodation Advisor, and UI notifications.
 */

// User Session State
let currentUser = null;
let activeAuthRole = 'student';
let activeAuthMode = 'signin';
let toastTimeout = null;

window.currentUser = currentUser;

// =========================================================================
// REUSABLE API SERVICE & CLOUD STORE INTEGRATION
// =========================================================================
let supabaseClient = null;

const apiService = {
  getConfig() {
    const supabaseUrl = window.SUPABASE_URL || localStorage.getItem('BUNK_BREW_SUPABASE_URL') || '';
    const supabaseKey = window.SUPABASE_ANON_KEY || localStorage.getItem('BUNK_BREW_SUPABASE_ANON_KEY') || '';
    const geminiKey = window.GEMINI_API_KEY || localStorage.getItem('BUNK_BREW_GEMINI_API_KEY') || '';
    return {
      supabaseUrl,
      supabaseKey,
      geminiKey,
      hasSupabase: Boolean(supabaseUrl && supabaseKey && window.supabase),
      hasGemini: Boolean(geminiKey)
    };
  },

  getClient() {
    if (supabaseClient) return supabaseClient;
    const config = this.getConfig();
    if (config.hasSupabase) {
      try {
        supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);
        const syncText = document.getElementById('cloudSyncText');
        if (syncText) syncText.textContent = 'Supabase Live DB';
        return supabaseClient;
      } catch (err) {
        console.warn('Supabase initialization fallback:', err);
      }
    }
    return null;
  },

  async fetchProperties() {
    const client = this.getClient();
    if (!client) return { data: null, error: 'Supabase client not configured' };
    try {
      const { data, error } = await client
        .from('lpu_properties')
        .select('*')
        .order('rating', { ascending: false });
      return { data, error };
    } catch (err) {
      console.warn('apiService.fetchProperties error:', err);
      return { data: null, error: err.message || err };
    }
  },

  async upsertProperty(propertyData) {
    const client = this.getClient();
    if (!client) return { data: null, error: 'Supabase client not configured' };
    try {
      const { data, error } = await client
        .from('lpu_properties')
        .upsert(propertyData);
      return { data, error };
    } catch (err) {
      console.warn('apiService.upsertProperty error:', err);
      return { data: null, error: err.message || err };
    }
  },

  async deleteProperty(propertyId) {
    const client = this.getClient();
    if (!client) return { data: null, error: 'Supabase client not configured' };
    try {
      const { data, error } = await client
        .from('lpu_properties')
        .delete()
        .eq('id', propertyId);
      return { data, error };
    } catch (err) {
      console.warn('apiService.deleteProperty error:', err);
      return { data: null, error: err.message || err };
    }
  },

  async saveShortlistItem(propId) {
    const client = this.getClient();
    const user = window.currentUser;
    if (!client || !user) return { success: true, localOnly: true };
    try {
      const { data, error } = await client
        .from('user_shortlists')
        .upsert({ user_email: user.email, property_id: propId, saved_at: new Date().toISOString() });
      return { data, error, success: !error };
    } catch (err) {
      return { success: false, error: err.message || err };
    }
  },

  async removeShortlistItem(propId) {
    const client = this.getClient();
    const user = window.currentUser;
    if (!client || !user) return { success: true, localOnly: true };
    try {
      const { data, error } = await client
        .from('user_shortlists')
        .delete()
        .match({ user_email: user.email, property_id: propId });
      return { data, error, success: !error };
    } catch (err) {
      return { success: false, error: err.message || err };
    }
  },

  async saveBookingVisit(visitRecord) {
    const client = this.getClient();
    const user = window.currentUser;
    if (!client) return { success: true, localOnly: true };
    try {
      const { data, error } = await client
        .from('lpu_bookings')
        .upsert({
          ref_code: visitRecord.ref,
          user_email: user?.email || 'guest',
          property_id: visitRecord.propertyId,
          property_name: visitRecord.propertyName,
          booking_type: visitRecord.type,
          medium: visitRecord.medium,
          visit_date: visitRecord.date,
          time_slot: visitRecord.timeSlot,
          sharing: visitRecord.sharing,
          status: visitRecord.status || 'Confirmed',
          created_at: visitRecord.createdAt || new Date().toISOString()
        });
      return { data, error, success: !error };
    } catch (err) {
      return { success: false, error: err.message || err };
    }
  },

  async deleteBookingVisit(refCode) {
    const client = this.getClient();
    if (!client) return { success: true, localOnly: true };
    try {
      const { data, error } = await client
        .from('lpu_bookings')
        .delete()
        .eq('ref_code', refCode);
      return { data, error, success: !error };
    } catch (err) {
      return { success: false, error: err.message || err };
    }
  },

  async callGeminiAdvisor(userPrompt) {
    return await callGeminiAdvisor(userPrompt);
  }
};

window.apiService = apiService;
window.cloudStore = apiService;

// Initialize Supabase client if configured
apiService.getClient();

/**
 * Main DOMContentLoaded Initialization
 */
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Set default booking dates
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextMonth = new Date();
  nextMonth.setDate(nextMonth.getDate() + 14);

  const visitDateInput = document.getElementById('visitDate');
  const moveInDateInput = document.getElementById('moveInDate');
  if (visitDateInput) visitDateInput.value = tomorrow.toISOString().split('T')[0];
  if (moveInDateInput) moveInDateInput.value = nextMonth.toISOString().split('T')[0];

  // 2. Initialize 360 drag/touch listeners
  if (window.initPanoramaControls) window.initPanoramaControls();

  // 3. Restore persisted user session
  restoreUserSession();

  // 4. Update activity badges
  if (window.updateActivityBadges) window.updateActivityBadges();

  // 5. Hydrate from Supabase PostgreSQL if configured
  if (apiService.getClient()) {
    await fetchSupabaseProperties();
  }

  // 6. Initial render through filter pipeline
  if (window.applyFilters) window.applyFilters();
});

// =========================================================================
// SUPABASE POSTGRESQL DATA HYDRATION
// =========================================================================
async function fetchSupabaseProperties() {
  const spinner = document.getElementById('dbLoadingSpinner');
  if (spinner) spinner.classList.remove('hidden');

  try {
    const { data, error } = await apiService.fetchProperties();

    if (!error && Array.isArray(data) && data.length > 0) {
      data.forEach(row => {
        const mapped = {
          id: row.id,
          name: row.name,
          neighborhood: row.address || row.neighborhood,
          hub: row.hub || 'Law Gate',
          nearestCampus: row.nearest_campus || 'LPU Gate',
          distanceKm: Number(row.distance_km) || 1.0,
          occupancy: row.occupancy || 'Boys',
          sharingOptions: row.sharing_options || ['Single', 'Double'],
          monthlyRent: Number(row.monthly_rent) || 0,
          securityDeposit: Number(row.security_deposit) || 0,
          curfew: row.no_curfew ? 'Open 24 Hours' : (row.curfew || '10:30 PM Curfew'),
          noCurfew: Boolean(row.no_curfew),
          rating: Number(row.rating) || 4.5,
          reviewsCount: Number(row.reviews_count) || 1,
          phone: row.owner_phone || 'Contact Owner',
          verificationStatus: row.verification_status || 'Supabase Verified',
          mapsUrl: row.maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(row.name + ' ' + (row.address || 'LPU Phagwara'))}`,
          availableBeds: Number(row.available_beds) || 3,
          carpetArea: row.carpet_area || "240 sq.ft (16' × 15')",
          amenities: row.amenities || ['High-Speed Wi-Fi', 'Full DG Backup', 'Winter Geyser'],
          mealSummary: row.meal_summary || 'Flexible Dining & Mess Options',
          mealMenu: row.meal_menu || 'Contact owner directly for current meal tariff.',
          rules: row.rules || ['Zero brokerage guaranteed'],
          coverImage: row.photo_url || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
          panoramas: window.PROPERTIES[0]?.panoramas || []
        };
        const existingIdx = window.PROPERTIES.findIndex(p => p.id === mapped.id);
        if (existingIdx !== -1) {
          window.PROPERTIES[existingIdx] = mapped;
        } else {
          window.PROPERTIES.unshift(mapped);
        }
      });
    }
  } catch (err) {
    console.warn('Supabase fetch fallback:', err);
  } finally {
    if (spinner) spinner.classList.add('hidden');
  }
}

// =========================================================================
// USER AUTHENTICATION & PROFILE SESSIONS
// =========================================================================
function restoreUserSession() {
  try {
    const stored = localStorage.getItem('bunk_brew_user');
    if (stored) {
      currentUser = JSON.parse(stored);
      window.currentUser = currentUser;
    }
  } catch (e) {}
  if (window.switchUserAccountData) window.switchUserAccountData();
  updateAuthUI();
}

function saveUserSession(userObj) {
  currentUser = userObj;
  window.currentUser = currentUser;
  try {
    localStorage.setItem('bunk_brew_user', JSON.stringify(userObj));

    // Maintain known accounts list for seamless account switching
    let knownAccounts = [];
    try {
      const stored = localStorage.getItem('bunk_brew_known_accounts');
      if (stored) knownAccounts = JSON.parse(stored);
      if (!Array.isArray(knownAccounts)) knownAccounts = [];
    } catch (e) {
      knownAccounts = [];
    }
    const existingIdx = knownAccounts.findIndex(acc => acc.email?.toLowerCase() === userObj.email?.toLowerCase());
    if (existingIdx !== -1) {
      knownAccounts[existingIdx] = userObj;
    } else {
      knownAccounts.unshift(userObj);
    }
    if (knownAccounts.length > 5) knownAccounts = knownAccounts.slice(0, 5);
    localStorage.setItem('bunk_brew_known_accounts', JSON.stringify(knownAccounts));
  } catch (e) {}

  if (window.switchUserAccountData) window.switchUserAccountData();
  updateAuthUI();
}

function updateAuthUI() {
  const signInBtn = document.getElementById('navSignInBtn');
  const userWrapper = document.getElementById('navUserMenuWrapper');
  if (!signInBtn || !userWrapper) return;

  if (!currentUser) {
    signInBtn.classList.remove('hidden');
    userWrapper.classList.add('hidden');
    return;
  }

  signInBtn.classList.add('hidden');
  userWrapper.classList.remove('hidden');

  const initials = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const avatarEl = document.getElementById('navUserAvatar');
  const nameEl = document.getElementById('navUserName');
  const dropNameEl = document.getElementById('dropFullName');
  const dropEmailEl = document.getElementById('dropEmail');
  const dropRolePill = document.getElementById('dropRolePill');
  const dropMeta = document.getElementById('dropMetaInfo');

  if (avatarEl) avatarEl.textContent = initials || 'LP';
  if (nameEl) nameEl.textContent = currentUser.name;
  if (dropNameEl) dropNameEl.textContent = currentUser.name;
  if (dropEmailEl) dropEmailEl.textContent = currentUser.email;

  if (currentUser.role === 'owner') {
    if (dropRolePill) dropRolePill.textContent = 'Direct PG Owner';
    if (dropMeta) dropMeta.textContent = `${currentUser.pgName || 'Verified Property'} • ₹0 Brokerage`;
  } else {
    if (dropRolePill) dropRolePill.textContent = 'LPU Student';
    if (dropMeta) dropMeta.textContent = currentUser.regNo ? `LPU Reg. No: ${currentUser.regNo}` : 'Lovely Professional University';
  }

  if (window.updateActivityBadges) window.updateActivityBadges();
}

function toggleUserDropdown(e) {
  if (e) e.stopPropagation();
  const dropdown = document.getElementById('userProfileDropdown');
  if (dropdown) dropdown.classList.toggle('hidden');
}

function closeUserDropdown() {
  const dropdown = document.getElementById('userProfileDropdown');
  if (dropdown) dropdown.classList.add('hidden');
}

document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('navUserMenuWrapper');
  if (wrapper && !wrapper.contains(e.target)) closeUserDropdown();
});

function openAuthModal(role = 'student', mode = 'signin') {
  renderKnownAccounts();
  switchAuthRole(role);
  switchAuthMode(mode);
  document.getElementById('authModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  document.getElementById('authModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function switchAuthRole(role) {
  activeAuthRole = role;
  const tabStudent = document.getElementById('roleTabStudent');
  const tabOwner = document.getElementById('roleTabOwner');
  const googleSec = document.getElementById('studentGoogleSection');
  const ownerBanner = document.getElementById('ownerPledgeBanner');
  const antiBrokerBox = document.getElementById('ownerAntiBrokerBox');
  const demoBtn = document.getElementById('demoQuickFillBtn');
  const noBrokerCheck = document.getElementById('ownerNoBrokerCheck');

  if (role === 'student') {
    tabStudent.className = 'py-2.5 px-3 rounded-lg text-xs font-bold bg-[#3D3128] text-[#FAF7F2] transition flex items-center justify-center gap-1.5';
    tabOwner.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition flex items-center justify-center gap-1.5';
    if (googleSec) googleSec.classList.remove('hidden');
    if (ownerBanner) ownerBanner.classList.add('hidden');
    if (antiBrokerBox) antiBrokerBox.classList.add('hidden');
    if (noBrokerCheck) noBrokerCheck.required = false;
    if (demoBtn) demoBtn.textContent = 'Demo Student Login';
  } else {
    tabOwner.className = 'py-2.5 px-3 rounded-lg text-xs font-bold bg-[#3E4D3A] text-[#FAF7F2] transition flex items-center justify-center gap-1.5';
    tabStudent.className = 'py-2.5 px-3 rounded-lg text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition flex items-center justify-center gap-1.5';
    if (googleSec) googleSec.classList.add('hidden');
    if (ownerBanner) ownerBanner.classList.remove('hidden');
    if (antiBrokerBox) antiBrokerBox.classList.remove('hidden');
    if (noBrokerCheck) noBrokerCheck.required = true;
    if (demoBtn) demoBtn.textContent = 'Demo Owner Login';
  }
  updateAuthModeFields();
}

function switchAuthMode(mode) {
  activeAuthMode = mode;
  const tabSignIn = document.getElementById('modeTabSignIn');
  const tabSignUp = document.getElementById('modeTabSignUp');
  if (mode === 'signin') {
    tabSignIn.className = 'text-xs font-extrabold text-[#3D3128] border-b-2 border-[#3D3128] pb-1.5 -mb-2.5 transition';
    tabSignUp.className = 'text-xs font-semibold text-[#8C7E6E] hover:text-[#3D3128] pb-1.5 -mb-2.5 transition';
  } else {
    tabSignUp.className = 'text-xs font-extrabold text-[#3D3128] border-b-2 border-[#3D3128] pb-1.5 -mb-2.5 transition';
    tabSignIn.className = 'text-xs font-semibold text-[#8C7E6E] hover:text-[#3D3128] pb-1.5 -mb-2.5 transition';
  }
  updateAuthModeFields();
}

function updateAuthModeFields() {
  const nameGroup = document.getElementById('authNameGroup');
  const regNoGroup = document.getElementById('authRegNoGroup');
  const ownerExtraGroup = document.getElementById('authOwnerExtraGroup');
  const submitText = document.getElementById('authSubmitBtnText');
  const fullNameInput = document.getElementById('authFullName');
  const regNoInput = document.getElementById('authRegNo');

  if (activeAuthMode === 'signup') {
    if (nameGroup) nameGroup.classList.remove('hidden');
    if (fullNameInput) fullNameInput.required = true;
    if (activeAuthRole === 'student') {
      if (regNoGroup) regNoGroup.classList.remove('hidden');
      if (regNoInput) regNoInput.required = true;
      if (ownerExtraGroup) ownerExtraGroup.classList.add('hidden');
      if (submitText) submitText.textContent = 'Create LPU Student Account';
    } else {
      if (regNoGroup) regNoGroup.classList.add('hidden');
      if (regNoInput) regNoInput.required = false;
      if (ownerExtraGroup) ownerExtraGroup.classList.remove('hidden');
      if (submitText) submitText.textContent = 'Create Direct Owner Account';
    }
  } else {
    if (nameGroup) nameGroup.classList.add('hidden');
    if (regNoGroup) regNoGroup.classList.add('hidden');
    if (ownerExtraGroup) ownerExtraGroup.classList.add('hidden');
    if (fullNameInput) fullNameInput.required = false;
    if (regNoInput) regNoInput.required = false;
    if (submitText) submitText.textContent = activeAuthRole === 'student' ? 'Sign In as LPU Student' : 'Sign In as Direct Owner';
  }
}

function toggleAuthPasswordVisibility() {
  const pwInput = document.getElementById('authPassword');
  const eyeIcon = document.getElementById('authEyeIcon');
  if (!pwInput || !eyeIcon) return;
  pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
  eyeIcon.className = pwInput.type === 'password' ? 'ph-bold ph-eye text-base' : 'ph-bold ph-eye-slash text-base';
}

function handleGoogleSignIn() {
  saveUserSession({
    role: 'student',
    name: 'Rohan Verma',
    email: 'rohan.12408912@lpu.in',
    regNo: '12408912'
  });
  closeAuthModal();
  showToast('Signed in with Google as Rohan Verma');
}

function handleDemoLogin() {
  if (activeAuthRole === 'student') {
    handleGoogleSignIn();
  } else {
    saveUserSession({
      role: 'owner',
      name: 'Gurpreet Singh',
      email: 'owner@sardarapartment.in',
      pgName: 'Sardar Apartment (Simar Enclave)',
      phone: '082890 02152'
    });
    closeAuthModal();
    showToast('Signed in as Direct Owner: Gurpreet Singh');
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('authEmail').value.trim();
  const rawName = document.getElementById('authFullName').value.trim();
  const derivedName = rawName || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

  if (activeAuthRole === 'student') {
    saveUserSession({
      role: 'student',
      name: derivedName,
      email,
      regNo: document.getElementById('authRegNo').value.trim() || '12408912'
    });
    closeAuthModal();
    showToast(`Welcome ${derivedName}!`);
  } else {
    const pgName = document.getElementById('authPgName').value.trim() || 'Direct LPU Residency';
    saveUserSession({
      role: 'owner',
      name: derivedName,
      email,
      pgName,
      phone: document.getElementById('authOwnerPhone').value.trim() || '+91 98765 43210'
    });
    closeAuthModal();
    showToast(`Signed in as Direct Owner (${pgName})`);
  }
  e.target.reset();
}

function handleUserLogout() {
  closeUserDropdown();
  currentUser = null;
  window.currentUser = null;
  try {
    localStorage.removeItem('bunk_brew_user');
  } catch (e) {}

  // Clean form states in booking modal
  const studentName = document.getElementById('studentName');
  const studentRegNo = document.getElementById('studentRegNo');
  if (studentName) studentName.value = '';
  if (studentRegNo) studentRegNo.value = '';
  const authPrompt = document.getElementById('bookingAuthPrompt');
  if (authPrompt) authPrompt.classList.remove('hidden');

  if (window.switchUserAccountData) window.switchUserAccountData();
  updateAuthUI();
  showToast('Signed out');
}

function handleSwitchAccount() {
  closeUserDropdown();
  renderKnownAccounts();
  openAuthModal(currentUser?.role || 'student', 'signin');
}

function renderKnownAccounts() {
  const section = document.getElementById('authKnownAccountsSection');
  const list = document.getElementById('authKnownAccountsList');
  if (!section || !list) return;

  let knownAccounts = [];
  try {
    const stored = localStorage.getItem('bunk_brew_known_accounts');
    if (stored) knownAccounts = JSON.parse(stored);
  } catch (e) {}

  if (!Array.isArray(knownAccounts) || knownAccounts.length === 0) {
    section.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  section.classList.remove('hidden');
  list.innerHTML = knownAccounts.map(acc => {
    const isCurrent = currentUser && currentUser.email?.toLowerCase() === acc.email?.toLowerCase();
    const initials = (acc.name || 'User').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const roleBadge = acc.role === 'owner' ? 'Owner' : 'Student';
    return `
      <div class="flex items-center justify-between p-2 rounded-lg bg-[#FAF7F2] border border-[#E5DDD0] text-xs">
        <div class="flex items-center gap-2 min-w-0">
          <div class="w-6 h-6 rounded-full bg-[#3D3128] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center shrink-0">
            ${initials}
          </div>
          <div class="min-w-0">
            <p class="font-bold text-[#3D3128] truncate leading-tight">${acc.name} <span class="text-[9px] font-semibold text-[#8C7E6E]">(${roleBadge})</span></p>
            <p class="text-[10px] text-[#8C7E6E] truncate leading-tight">${acc.email}</p>
          </div>
        </div>
        ${isCurrent ? `
          <span class="text-[10px] font-bold text-[#3E4D3A] px-2 py-0.5 rounded bg-[#E8EDE5]">Active</span>
        ` : `
          <button type="button" onclick="switchDirectlyToAccount('${encodeURIComponent(acc.email)}')" class="px-2.5 py-1 rounded bg-[#3D3128] hover:bg-[#59483B] text-[#FAF7F2] text-[11px] font-bold transition">
            Switch
          </button>
        `}
      </div>
    `;
  }).join('');
}

function switchDirectlyToAccount(encodedEmail) {
  const email = decodeURIComponent(encodedEmail);
  try {
    const stored = localStorage.getItem('bunk_brew_known_accounts');
    if (stored) {
      const knownAccounts = JSON.parse(stored);
      const acc = knownAccounts.find(a => a.email?.toLowerCase() === email.toLowerCase());
      if (acc) {
        saveUserSession(acc);
        closeAuthModal();
        showToast(`Switched account to ${acc.name}`);
        return;
      }
    }
  } catch (e) {}
}

function clearKnownAccounts() {
  try {
    localStorage.removeItem('bunk_brew_known_accounts');
  } catch (e) {}
  const section = document.getElementById('authKnownAccountsSection');
  if (section) section.classList.add('hidden');
  showToast('Account switch history cleared');
}

// =========================================================================
// DIRECT PG OWNER & ADMIN DESK (CRUD)
// =========================================================================
function openOwnerListingModal() {
  if (!currentUser || currentUser.role !== 'owner') {
    openAuthModal('owner', 'signup');
    return;
  }
  resetOwnerFormForCreate();
  switchOwnerAdminTab('form');
  document.getElementById('ownerListingModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeOwnerListingModal() {
  document.getElementById('ownerListingModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function switchOwnerAdminTab(tab) {
  const formBtn = document.getElementById('adminTabFormBtn');
  const listBtn = document.getElementById('adminTabListBtn');
  const formEl = document.getElementById('ownerPropertyForm');
  const listEl = document.getElementById('adminDatabaseListView');
  const totalCountEl = document.getElementById('adminTotalRecordsCount');

  if (totalCountEl && window.PROPERTIES) {
    totalCountEl.textContent = window.PROPERTIES.length;
  }

  if (tab === 'form') {
    formBtn.className = 'py-2 px-3 rounded-xl text-xs font-bold bg-[#3E4D3A] text-[#FAF7F2] transition';
    listBtn.className = 'py-2 px-3 rounded-xl text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition';
    formEl.classList.remove('hidden');
    listEl.classList.add('hidden');
  } else {
    listBtn.className = 'py-2 px-3 rounded-xl text-xs font-bold bg-[#3E4D3A] text-[#FAF7F2] transition';
    formBtn.className = 'py-2 px-3 rounded-xl text-xs font-semibold text-[#59483B] hover:text-[#3D3128] transition';
    listEl.classList.remove('hidden');
    formEl.classList.add('hidden');
    renderAdminDatabaseList();
  }
}

function resetOwnerFormForCreate() {
  document.getElementById('editPropertyId').value = '';
  document.getElementById('newPgName').value = currentUser?.pgName || '';
  document.getElementById('newPgHub').value = 'Law Gate';
  document.getElementById('newPgAddress').value = '';
  document.getElementById('newPgRent').value = '7500';
  document.getElementById('newPgDeposit').value = '5000';
  document.getElementById('newPgDistance').value = '0.9';
  document.getElementById('newPgOccupancy').value = 'Boys';
  document.getElementById('newPgPhone').value = currentUser?.phone || '';
  document.getElementById('newPgVerification').value = 'Direct Owner Verified';
  document.getElementById('newPgPhotoUrl').value = '';
  document.getElementById('newPgMapsUrl').value = '';
  document.getElementById('newPgNoCurfew').checked = true;
  document.getElementById('newPgAc').checked = true;
  document.getElementById('newPgFood').checked = true;
  document.getElementById('ownerSubmitBtn').textContent = 'Save & Publish Property Record (₹0 Fee)';
}

function renderAdminDatabaseList() {
  const container = document.getElementById('adminDatabaseListView');
  const properties = window.PROPERTIES || [];
  container.innerHTML = properties.map(prop => `
    <div class="p-3.5 rounded-2xl bg-[#F2ECE3] border border-[#E5DDD0] flex items-center justify-between gap-3">
      <div class="min-w-0">
        <div class="flex items-center gap-1.5">
          <span class="px-2 py-0.5 rounded bg-[#F1F4EF] text-[#3E4D3A] text-[10px] font-bold">${prop.hub}</span>
          <span class="text-[11px] font-semibold text-[#8C7E6E]">${prop.distanceKm} km • ${window.formatINR ? window.formatINR(prop.monthlyRent) : '₹' + prop.monthlyRent}/mo</span>
        </div>
        <h4 class="text-sm font-extrabold text-[#3D3128] truncate mt-1">${prop.name}</h4>
        <p class="text-[11px] text-[#59483B] truncate">${prop.neighborhood}</p>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="editPropertyRecord('${prop.id}')" class="px-3 py-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#FAF7F2] border border-[#D5C9B8] text-[#3D3128] text-xs font-bold transition">
          Edit
        </button>
        <button type="button" onclick="deletePropertyRecord('${prop.id}')" class="p-1.5 rounded-lg bg-[#FFFDF9] hover:bg-[#F8F0EC] border border-[#D5C9B8] text-[#9E6248] transition" title="Delete Record">
          <i class="ph-bold ph-trash text-xs"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function editPropertyRecord(propId) {
  const properties = window.PROPERTIES || [];
  const prop = properties.find(p => p.id === propId);
  if (!prop) return;

  document.getElementById('editPropertyId').value = prop.id;
  document.getElementById('newPgName').value = prop.name;
  document.getElementById('newPgHub').value = prop.hub;
  document.getElementById('newPgAddress').value = prop.neighborhood;
  document.getElementById('newPgRent').value = prop.monthlyRent;
  document.getElementById('newPgDeposit').value = prop.securityDeposit;
  document.getElementById('newPgDistance').value = prop.distanceKm;
  document.getElementById('newPgOccupancy').value = prop.occupancy;
  document.getElementById('newPgPhone').value = prop.phone;
  document.getElementById('newPgVerification').value = prop.verificationStatus || 'Google Verified';
  document.getElementById('newPgPhotoUrl').value = prop.coverImage || '';
  document.getElementById('newPgMapsUrl').value = prop.mapsUrl || '';
  document.getElementById('newPgNoCurfew').checked = Boolean(prop.noCurfew);

  const amenStr = prop.amenities.join(' ').toLowerCase();
  document.getElementById('newPgAc').checked = amenStr.includes('ac');
  document.getElementById('newPgFood').checked = amenStr.includes('mess') || amenStr.includes('meal');
  document.getElementById('ownerSubmitBtn').textContent = 'Update Property Record';
  switchOwnerAdminTab('form');
}

async function deletePropertyRecord(propId) {
  const properties = window.PROPERTIES || [];
  const idx = properties.findIndex(p => p.id === propId);
  if (idx === -1) return;

  const removed = properties.splice(idx, 1)[0];
  await apiService.deleteProperty(propId);

  renderAdminDatabaseList();
  if (window.applyFilters) window.applyFilters();
  showToast(`Removed "${removed.name}"`);
}

async function handleOwnerPublishProperty(e) {
  e.preventDefault();
  const editId = document.getElementById('editPropertyId').value.trim();
  const name = document.getElementById('newPgName').value.trim();
  const hub = document.getElementById('newPgHub').value;
  const address = document.getElementById('newPgAddress').value.trim();
  const rent = Number(document.getElementById('newPgRent').value || 0);
  const deposit = Number(document.getElementById('newPgDeposit').value || 0);
  const distanceKm = Number(document.getElementById('newPgDistance').value);
  const occupancy = document.getElementById('newPgOccupancy').value;
  const phone = document.getElementById('newPgPhone').value.trim() || 'Contact Owner';
  const verificationStatus = document.getElementById('newPgVerification').value;
  const photoUrl = document.getElementById('newPgPhotoUrl').value.trim() || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80';
  const mapsUrl = document.getElementById('newPgMapsUrl').value.trim() || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' ' + address)}`;
  const noCurfew = document.getElementById('newPgNoCurfew').checked;
  const hasAc = document.getElementById('newPgAc').checked;
  const hasFood = document.getElementById('newPgFood').checked;

  const amenities = ['Direct Owner (₹0 Fee)', 'High-Speed Wi-Fi', 'Full DG Backup', 'Winter Geyser'];
  if (noCurfew) amenities.unshift('Open 24 Hours');
  if (hasAc) amenities.push('Split AC');
  if (hasFood) amenities.push('3-Time Homely Mess');

  const recordObj = {
    id: editId || ('lpu-owner-' + Date.now()),
    name,
    neighborhood: address,
    hub,
    nearestCampus: `LPU ${hub}`,
    distanceKm,
    occupancy,
    sharingOptions: ['Single', 'Double'],
    monthlyRent: rent,
    securityDeposit: deposit,
    curfew: noCurfew ? 'Open 24 Hours' : '10:30 PM Curfew',
    noCurfew,
    rating: 5.0,
    reviewsCount: 1,
    phone,
    verificationStatus,
    mapsUrl,
    availableBeds: 4,
    carpetArea: "240 sq.ft (16' × 15')",
    amenities,
    mealSummary: hasFood ? '3-Time Homely Meals Included' : 'Flexible Dining & Tiffin Options',
    mealMenu: 'Zero brokerage guaranteed. Contact owner directly for room details.',
    rules: [`${verificationStatus} — ₹0 brokerage`, `Direct Phone: ${phone}`],
    coverImage: photoUrl,
    panoramas: window.PROPERTIES[0]?.panoramas || []
  };

  const properties = window.PROPERTIES || [];
  if (editId) {
    const existingIdx = properties.findIndex(p => p.id === editId);
    if (existingIdx !== -1) {
      recordObj.rating = properties[existingIdx].rating;
      recordObj.reviewsCount = properties[existingIdx].reviewsCount;
      properties[existingIdx] = recordObj;
    }
  } else {
    properties.unshift(recordObj);
  }

  await apiService.upsertProperty({
    id: recordObj.id,
    name: recordObj.name,
    address: recordObj.neighborhood,
    hub: recordObj.hub,
    nearest_campus: recordObj.nearestCampus,
    distance_km: recordObj.distanceKm,
    occupancy: recordObj.occupancy,
    sharing_options: recordObj.sharingOptions,
    monthly_rent: recordObj.monthlyRent,
    security_deposit: recordObj.securityDeposit,
    no_curfew: recordObj.noCurfew,
    curfew: recordObj.curfew,
    rating: recordObj.rating,
    reviews_count: recordObj.reviewsCount,
    owner_phone: recordObj.phone,
    verification_status: recordObj.verificationStatus,
    maps_url: recordObj.mapsUrl,
    photo_url: recordObj.coverImage,
    amenities: recordObj.amenities
  });

  closeOwnerListingModal();
  if (window.applyFilters) window.applyFilters();
  showToast(editId ? `Updated "${name}"!` : `"${name}" published live with ₹0 fee!`);
  resetOwnerFormForCreate();
}

// =========================================================================
// GOOGLE AI STUDIO (GEMINI) ACCOMMODATION ADVISOR
// =========================================================================
function openAiAdvisorModal() {
  document.getElementById('aiAdvisorModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAiAdvisorModal() {
  document.getElementById('aiAdvisorModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function sendQuickAiPrompt(promptText) {
  const input = document.getElementById('aiChatInput');
  if (input) {
    input.value = promptText;
    handleAiChatSubmit(new Event('submit'));
  }
}

function appendAiBubble(role, htmlText) {
  const container = document.getElementById('aiChatMessages');
  if (!container) return;
  const wrapper = document.createElement('div');
  if (role === 'user') {
    wrapper.className = 'flex items-start justify-end gap-2.5';
    wrapper.innerHTML = `<div class="bg-[#3D3128] text-[#FAF7F2] rounded-2xl rounded-tr-xs p-3.5 text-xs sm:text-sm max-w-[85%] leading-relaxed">${htmlText}</div>`;
  } else {
    wrapper.className = 'flex items-start gap-2.5';
    wrapper.innerHTML = `
      <div class="w-8 h-8 rounded-xl bg-[#3D3128] text-[#FAF7F2] flex items-center justify-center shrink-0 mt-0.5">
        <i class="ph-fill ph-sparkle text-sm text-[#E5DDD0]"></i>
      </div>
      <div class="bg-[#FFFDF9] border border-[#E5DDD0] rounded-2xl rounded-tl-xs p-3.5 text-xs sm:text-sm text-[#59483B] max-w-[88%] leading-relaxed space-y-1.5">${htmlText}</div>
    `;
  }
  container.appendChild(wrapper);
  container.scrollTop = container.scrollHeight;
  return wrapper;
}

function formatMarkdownLite(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#3D3128]">$1</strong>')
    .replace(/\n/g, '<br/>');
}

function generateGroundedAdvisorResponse(promptText, properties) {
  const q = (promptText || '').toLowerCase();
  let matches = [...properties];

  // Gender filter
  if (q.includes('girl') || q.includes('female')) {
    matches = matches.filter(p => p.occupancy && p.occupancy.includes('Girls'));
  } else if (q.includes('boy') || q.includes('male')) {
    matches = matches.filter(p => p.occupancy && p.occupancy.includes('Boys'));
  }

  // Location / hub filter
  const hubs = ['Law Gate', 'Chaheru', 'Phagwara', 'Green Valley Area', 'LPU Main Gate Area', 'Nearby University Road'];
  const matchedHub = hubs.find(h => q.includes(h.toLowerCase()));
  if (matchedHub) {
    matches = matches.filter(p => p.hub === matchedHub);
  }

  // Sharing filter
  if (q.includes('single')) {
    matches = matches.filter(p => p.sharingOptions?.includes('Single'));
  } else if (q.includes('double')) {
    matches = matches.filter(p => p.sharingOptions?.includes('Double'));
  } else if (q.includes('triple')) {
    matches = matches.filter(p => p.sharingOptions?.includes('Triple'));
  }

  // Amenities filter
  if (q.includes('ac') || q.includes('air condition')) {
    matches = matches.filter(p => p.amenities?.some(a => a.toLowerCase().includes('ac')));
  }
  if (q.includes('food') || q.includes('mess')) {
    matches = matches.filter(p => p.amenities?.some(a => a.toLowerCase().includes('mess') || a.toLowerCase().includes('food') || a.toLowerCase().includes('meal')));
  }
  if (q.includes('wifi') || q.includes('wi-fi')) {
    matches = matches.filter(p => p.amenities?.some(a => a.toLowerCase().includes('wi-fi')));
  }
  if (q.includes('curfew') || q.includes('24 hour') || q.includes('open')) {
    matches = matches.filter(p => p.noCurfew || p.curfew?.toLowerCase().includes('24 hour'));
  }

  // Budget / rent filter
  const priceMatch = q.match(/under\s*₹?\s*(\d+)/i) || q.match(/below\s*₹?\s*(\d+)/i) || q.match(/budget\s*₹?\s*(\d+)/i);
  if (priceMatch) {
    const maxRent = parseInt(priceMatch[1], 10);
    if (!isNaN(maxRent)) {
      matches = matches.filter(p => p.monthlyRent <= maxRent);
    }
  }

  if (matches.length === 0) {
    matches = properties.slice(0, 3);
  } else {
    if (q.includes('cheap') || q.includes('lowest') || q.includes('budget')) {
      matches.sort((a, b) => a.monthlyRent - b.monthlyRent);
    } else {
      matches.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
  }

  const top3 = matches.slice(0, 3);
  let reply = `Here are the top recommended accommodations on **Haven Living** matching your preferences:\n\n`;
  top3.forEach((p, idx) => {
    reply += `**${idx + 1}. ${p.name}** (${p.occupancy} PG)\n`;
    reply += `• **Location:** ${p.hub} (${p.distanceKm} km from LPU)\n`;
    reply += `• **Rent:** ₹${p.monthlyRent.toLocaleString('en-IN')}/mo • **Deposit:** ₹${p.securityDeposit.toLocaleString('en-IN')}\n`;
    reply += `• **Sharing:** ${p.sharingOptions?.join(', ')}\n`;
    reply += `• **Key Highlights:** ${p.amenities?.slice(0, 3).join(', ')}\n`;
    reply += `• **Direct Owner Contact:** ${p.phone} (${p.verificationStatus})\n\n`;
  });
  reply += `💡 *Tip: You can schedule a free in-person tour or directly contact the verified owner without paying any brokerage on Haven Living!*`;
  return reply;
}

async function callGeminiAdvisor(userPrompt) {
  const config = apiService.getConfig();
  const apiKey = config.geminiKey;

  const groundedCatalog = (window.PROPERTIES || []).map(p => ({
    name: p.name,
    address: p.neighborhood,
    hub: p.hub,
    distanceFromLPU_km: p.distanceKm,
    googleRating: p.rating,
    googleReviews: p.reviewsCount,
    phone: p.phone,
    occupancy: p.occupancy,
    sharing: p.sharingOptions,
    monthlyRentINR: p.monthlyRent,
    depositINR: p.securityDeposit,
    curfew: p.curfew,
    amenities: p.amenities
  }));

  // If Gemini API key is configured, perform live API call with retries and timeout
  if (apiKey) {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: {
        parts: [{
          text: `You are the Haven Living LPU AI Accommodation Advisor for Lovely Professional University (LPU) students in Phagwara/Jalandhar. Answer concisely using ONLY the verified Google Maps LPU property dataset below, citing real ratings, rents (₹), distances, and direct owner phone numbers. VERIFIED_LPU_PROPERTIES_JSON: ${JSON.stringify(groundedCatalog)}`
        }]
      }
    };

    const delays = [1000, 2000, 4000];
    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) return reply;
        throw new Error('Empty AI response');
      } catch (err) {
        if (attempt === delays.length) {
          console.warn('Gemini API call failed, falling back to grounded search advisor:', err);
          break; // Fall through to intelligent grounded fallback
        }
        await new Promise(res => setTimeout(res, delays[attempt]));
      }
    }
  }

  // Intelligent Grounded Fallback: Prevents crashes, delivers instant, verified answers
  return generateGroundedAdvisorResponse(userPrompt, window.PROPERTIES || []);
}

async function handleAiChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiSendBtn');
  const query = input.value.trim();
  if (!query) return;

  input.value = '';
  appendAiBubble('user', formatMarkdownLite(query));
  sendBtn.disabled = true;

  const loadingBubble = appendAiBubble('ai', '<span class="inline-flex items-center gap-2 text-[#8C7E6E]"><i class="ph-bold ph-spinner animate-spin text-[#3D3128]"></i> Checking Google-verified LPU properties...</span>');

  try {
    const aiText = await callGeminiAdvisor(query);
    loadingBubble.remove();
    appendAiBubble('ai', formatMarkdownLite(aiText));
  } catch (err) {
    loadingBubble.remove();
    appendAiBubble('ai', '<span class="text-[#824E37] font-semibold">Unable to process recommendation right now. Please try again or browse listings directly!</span>');
  } finally {
    sendBtn.disabled = false;
  }
}

// =========================================================================
// TOAST NOTIFICATIONS
// =========================================================================
function showToast(msg) {
  const banner = document.getElementById('toastBanner');
  const textEl = document.getElementById('toastMessage');
  if (!banner || !textEl) return;

  textEl.textContent = msg;
  banner.classList.remove('hidden');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => banner.classList.add('hidden'), 2500);
}

// Expose globally
window.apiService = apiService;
window.cloudStore = apiService;
window.showToast = showToast;
window.restoreUserSession = restoreUserSession;
window.saveUserSession = saveUserSession;
window.updateAuthUI = updateAuthUI;
window.toggleUserDropdown = toggleUserDropdown;
window.closeUserDropdown = closeUserDropdown;
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthRole = switchAuthRole;
window.switchAuthMode = switchAuthMode;
window.updateAuthModeFields = updateAuthModeFields;
window.toggleAuthPasswordVisibility = toggleAuthPasswordVisibility;
window.handleGoogleSignIn = handleGoogleSignIn;
window.handleDemoLogin = handleDemoLogin;
window.handleAuthSubmit = handleAuthSubmit;
window.handleUserLogout = handleUserLogout;
window.handleSwitchAccount = handleSwitchAccount;
window.renderKnownAccounts = renderKnownAccounts;
window.switchDirectlyToAccount = switchDirectlyToAccount;
window.clearKnownAccounts = clearKnownAccounts;
window.openOwnerListingModal = openOwnerListingModal;
window.closeOwnerListingModal = closeOwnerListingModal;
window.switchOwnerAdminTab = switchOwnerAdminTab;
window.resetOwnerFormForCreate = resetOwnerFormForCreate;
window.renderAdminDatabaseList = renderAdminDatabaseList;
window.editPropertyRecord = editPropertyRecord;
window.deletePropertyRecord = deletePropertyRecord;
window.handleOwnerPublishProperty = handleOwnerPublishProperty;
window.openAiAdvisorModal = openAiAdvisorModal;
window.closeAiAdvisorModal = closeAiAdvisorModal;
window.sendQuickAiPrompt = sendQuickAiPrompt;
window.handleAiChatSubmit = handleAiChatSubmit;
window.generateGroundedAdvisorResponse = generateGroundedAdvisorResponse;
