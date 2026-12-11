let currentUser = null;

function showAlert(message, type = 'success') {
  const box = document.getElementById('alertBox');
  if (!box) return;
  box.textContent = message;
  box.className = `alert alert-${type} show`;
  setTimeout(() => {
    box.classList.remove('show');
  }, 5000);
}

async function fetchJSON(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function loadSession() {
  try {
    const data = await fetchJSON('/api/auth/me');
    currentUser = data.user;
  } catch {
    currentUser = null;
  }
  updateNavbar();
  return currentUser;
}

function updateNavbar() {
  const navDashboard = document.getElementById('navDashboard');
  const navLogin = document.getElementById('navLogin');
  const navUser = document.getElementById('navUser');
  const navLogout = document.getElementById('navLogout');

  if (currentUser) {
    if (navDashboard) navDashboard.style.display = 'inline-block';
    if (navLogin) navLogin.style.display = 'none';
    if (navUser) {
      navUser.textContent = `${currentUser.name} (${currentUser.role})`;
      navUser.style.display = 'inline-block';
    }
    if (navLogout) {
      navLogout.style.display = 'inline-block';
      navLogout.onclick = async () => {
        await fetchJSON('/api/auth/logout', { method: 'POST' });
        window.location.href = '/login.html';
      };
    }
  } else {
    if (navDashboard) navDashboard.style.display = 'none';
    if (navLogin) navLogin.style.display = 'inline-block';
    if (navUser) navUser.style.display = 'none';
    if (navLogout) navLogout.style.display = 'none';
  }
}

// ==================== INDEX PAGE ====================
async function initIndexPage() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;

  const searchInput = document.getElementById('searchInput');
  const typeFilter = document.getElementById('typeFilter');
  const capacityFilter = document.getElementById('capacityFilter');
  const filterBtn = document.getElementById('filterBtn');

  async function loadResources() {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set('search', searchInput.value.trim());
    if (typeFilter.value !== 'All') params.set('type', typeFilter.value);
    if (capacityFilter.value) params.set('minCapacity', capacityFilter.value);

    try {
      const { resources } = await fetchJSON(`/api/resources?${params.toString()}`);
      if (resources.length === 0) {
        grid.innerHTML = '<p style="color:var(--muted);">No resources match your filters.</p>';
        return;
      }

      grid.innerHTML = resources
        .map(
          (r) => `
        <div class="card">
          <div>
            <div class="card-header">
              <div class="card-title">${escapeHTML(r.name)}</div>
              <span class="type-tag">${escapeHTML(r.type)}</span>
            </div>
            <div class="card-meta" style="margin-top:0.65rem;">
              <div><strong>Capacity:</strong> ${r.capacity} seats</div>
              <div><strong>Facilities:</strong> ${escapeHTML(r.facilities)}</div>
              <div><strong>Location:</strong> ${escapeHTML(r.location || 'Main Campus')}</div>
            </div>
          </div>
          <button class="btn btn-primary" onclick="openBookingModal('${r._id}', '${escapeHTML(r.name)}')">
            Book Resource
          </button>
        </div>
      `
        )
        .join('');
    } catch (err) {
      showAlert(err.message, 'error');
    }
  }

  filterBtn.addEventListener('click', loadResources);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadResources();
  });

  // Modal setup
  const modal = document.getElementById('bookingModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const bookingDate = document.getElementById('bookingDate');
  const bookingForm = document.getElementById('bookingForm');

  const today = new Date().toISOString().split('T')[0];
  bookingDate.min = today;
  bookingDate.value = today;

  closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  async function refreshAvailability() {
    const resourceId = document.getElementById('bookingResourceId').value;
    const date = bookingDate.value;
    const box = document.getElementById('slotAvailabilityBox');
    if (!resourceId || !date) return;

    try {
      const { bookedSlots, validSlots } = await fetchJSON(
        `/api/bookings/availability?resourceId=${encodeURIComponent(resourceId)}&date=${encodeURIComponent(date)}`
      );
      const bookedMap = new Map(bookedSlots.map((s) => [s.timeSlot, s.status]));

      box.innerHTML = validSlots
        .map((slot) => {
          const status = bookedMap.get(slot);
          const badge = status
            ? `<span class="badge badge-${status}">${status}</span>`
            : `<span class="badge badge-Approved">Available</span>`;
          return `<div class="slot-chip"><span>${escapeHTML(slot)}</span>${badge}</div>`;
        })
        .join('');
    } catch (err) {
      box.innerHTML = '';
    }
  }

  bookingDate.addEventListener('change', refreshAvailability);

  window.openBookingModal = (id, name) => {
    if (!currentUser) {
      window.location.href = '/login.html';
      return;
    }
    if (currentUser.role === 'admin') {
      showAlert('Admins manage bookings from the Dashboard. Use a student/faculty account to book.', 'error');
      return;
    }
    document.getElementById('bookingResourceId').value = id;
    document.getElementById('modalResourceName').textContent = `Book: ${name}`;
    bookingDate.value = today;
    document.getElementById('bookingPurpose').value = '';
    modal.classList.add('open');
    refreshAvailability();
  };

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const resourceId = document.getElementById('bookingResourceId').value;
    const date = bookingDate.value;
    const timeSlot = document.getElementById('bookingSlot').value;
    const purpose = document.getElementById('bookingPurpose').value.trim();

    try {
      const data = await fetchJSON('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({ resourceId, date, timeSlot, purpose })
      });
      modal.classList.remove('open');
      showAlert(data.message, 'success');
    } catch (err) {
      showAlert(err.message, 'error');
      refreshAvailability();
    }
  });

  await loadResources();
}

// ==================== LOGIN PAGE ====================
function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  if (!loginForm || !registerForm) return;

  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');

  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  });

  tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    registerForm.style.display = 'block';
    loginForm.style.display = 'none';
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
      await fetchJSON('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      window.location.href = '/dashboard.html';
    } catch (err) {
      showAlert(err.message, 'error');
    }
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const role = document.getElementById('regRole').value;
    const department = document.getElementById('regDepartment').value.trim();
    const password = document.getElementById('regPassword').value;

    try {
      await fetchJSON('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, role, department, password })
      });
      window.location.href = '/dashboard.html';
    } catch (err) {
      showAlert(err.message, 'error');
    }
  });
}

// ==================== DASHBOARD PAGE ====================
async function initDashboardPage() {
  const userDash = document.getElementById('userDashboard');
  const adminDash = document.getElementById('adminDashboard');
  if (!userDash || !adminDash) return;

  if (!currentUser) {
    window.location.href = '/login.html';
    return;
  }

  if (currentUser.role === 'admin') {
    adminDash.style.display = 'block';
    await loadAdminDashboard();
  } else {
    userDash.style.display = 'block';
    await loadUserDashboard();
  }
}

async function loadUserDashboard() {
  const tbody = document.getElementById('myBookingsBody');
  try {
    const { bookings } = await fetchJSON('/api/bookings/my');
    if (bookings.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);">You have no bookings yet.</td></tr>';
      return;
    }

    tbody.innerHTML = bookings
      .map(
        (b) => `
      <tr>
        <td><strong>${escapeHTML(b.resource ? b.resource.name : 'Deleted Resource')}</strong></td>
        <td>${escapeHTML(b.date)}</td>
        <td>${escapeHTML(b.timeSlot)}</td>
        <td>${escapeHTML(b.purpose)}</td>
        <td><span class="badge badge-${b.status}">${b.status}</span></td>
        <td>
          ${
            b.status === 'Pending'
              ? `<button class="btn btn-danger btn-sm" onclick="cancelBooking('${b._id}')">Cancel</button>`
              : '<span style="color:var(--muted);font-size:0.85rem;">—</span>'
          }
        </td>
      </tr>
    `
      )
      .join('');
  } catch (err) {
    showAlert(err.message, 'error');
  }
}

window.cancelBooking = async (id) => {
  try {
    const data = await fetchJSON(`/api/bookings/${id}`, { method: 'DELETE' });
    showAlert(data.message, 'success');
    await loadUserDashboard();
  } catch (err) {
    showAlert(err.message, 'error');
  }
};

async function loadAdminDashboard() {
  const bookingsBody = document.getElementById('adminBookingsBody');
  const resourcesBody = document.getElementById('adminResourcesBody');

  try {
    const [{ bookings, stats }, { resources }] = await Promise.all([
      fetchJSON('/api/admin/bookings'),
      fetchJSON('/api/resources')
    ]);

    document.getElementById('statResources').textContent = stats.totalResources;
    document.getElementById('statBookings').textContent = stats.totalBookings;
    document.getElementById('statPending').textContent = stats.pendingRequests;
    document.getElementById('statApproved').textContent = stats.approvedBookings;

    if (bookings.length === 0) {
      bookingsBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);">No booking requests found.</td></tr>';
    } else {
      bookingsBody.innerHTML = bookings
        .map(
          (b) => `
        <tr>
          <td>
            <strong>${escapeHTML(b.user ? b.user.name : 'Unknown')}</strong><br />
            <small style="color:var(--muted);">${escapeHTML(b.user ? b.user.email : '')} (${escapeHTML(b.user ? b.user.role : '')})</small>
          </td>
          <td>${escapeHTML(b.resource ? b.resource.name : 'Deleted')}</td>
          <td>${escapeHTML(b.date)}<br /><small style="color:var(--muted);">${escapeHTML(b.timeSlot)}</small></td>
          <td>${escapeHTML(b.purpose)}</td>
          <td><span class="badge badge-${b.status}">${b.status}</span></td>
          <td>
            ${
              b.status === 'Pending'
                ? `<div style="display:flex;gap:0.4rem;">
                     <button class="btn btn-success btn-sm" onclick="updateBookingStatus('${b._id}', 'Approved')">Approve</button>
                     <button class="btn btn-danger btn-sm" onclick="updateBookingStatus('${b._id}', 'Rejected')">Reject</button>
                   </div>`
                : '<span style="color:var(--muted);font-size:0.85rem;">Processed</span>'
            }
          </td>
        </tr>
      `
        )
        .join('');
    }

    resourcesBody.innerHTML = resources
      .map(
        (r) => `
      <tr>
        <td><strong>${escapeHTML(r.name)}</strong></td>
        <td>${escapeHTML(r.type)}</td>
        <td>${r.capacity}</td>
        <td>${escapeHTML(r.facilities)}</td>
        <td>${escapeHTML(r.location || 'Main Campus')}</td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteResource('${r._id}')">Delete</button></td>
      </tr>
    `
      )
      .join('');
  } catch (err) {
    showAlert(err.message, 'error');
  }

  const addForm = document.getElementById('addResourceForm');
  if (addForm && !addForm.dataset.bound) {
    addForm.dataset.bound = 'true';
    addForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('resName').value.trim(),
        type: document.getElementById('resType').value,
        capacity: Number(document.getElementById('resCapacity').value),
        facilities: document.getElementById('resFacilities').value.trim(),
        location: document.getElementById('resLocation').value.trim()
      };

      try {
        const data = await fetchJSON('/api/resources', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        addForm.reset();
        showAlert(data.message, 'success');
        await loadAdminDashboard();
      } catch (err) {
        showAlert(err.message, 'error');
      }
    });
  }
}

window.updateBookingStatus = async (id, status) => {
  try {
    const data = await fetchJSON(`/api/admin/bookings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
    showAlert(data.message, 'success');
    await loadAdminDashboard();
  } catch (err) {
    showAlert(err.message, 'error');
  }
};

window.deleteResource = async (id) => {
  try {
    const data = await fetchJSON(`/api/resources/${id}`, { method: 'DELETE' });
    showAlert(data.message, 'success');
    await loadAdminDashboard();
  } catch (err) {
    showAlert(err.message, 'error');
  }
};

// Bootstrap
document.addEventListener('DOMContentLoaded', async () => {
  await loadSession();
  await initIndexPage();
  initLoginPage();
  await initDashboardPage();
});
