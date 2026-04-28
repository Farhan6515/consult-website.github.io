// ─── HAMBURGER MENU ───
  function toggleMenu() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('mobileNav');
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  }

  // Consultation popup
  const consultationModal = document.getElementById('consultationModal');
  const consultationForm = document.getElementById('consultationForm');
  const consultationSuccess = document.getElementById('consultationSuccess');

  function openConsultationForm() {
    if (!consultationModal) return;
    consultationModal.classList.add('open');
    consultationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstField = consultationModal.querySelector('input, select, textarea, button');
    if (firstField) firstField.focus();
  }

  function closeConsultationForm() {
    if (!consultationModal) return;
    consultationModal.classList.remove('open');
    consultationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-book-consultation').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openConsultationForm();
    });
  });

  document.querySelectorAll('[data-close-consultation]').forEach(btn => {
    btn.addEventListener('click', closeConsultationForm);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && consultationModal?.classList.contains('open')) {
      closeConsultationForm();
    }
    if (e.key === 'Escape' && collegeModal?.classList.contains('open')) {
      closeCollegeList();
    }
  });

  function showConsultationMessage(message, type = 'success') {
    if (!consultationSuccess) return;
    consultationSuccess.textContent = message;
    consultationSuccess.classList.toggle('error', type === 'error');
    consultationSuccess.classList.add('show');
  }

  async function readJsonResponse(response) {
    const text = await response.text();
    if (!text) return {};

    try {
      return JSON.parse(text);
    } catch (error) {
      throw new Error('Server returned an invalid response. Please refresh and try again.');
    }
  }

  if (consultationForm) {
    consultationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = consultationForm.querySelector('button[type="submit"]');
      const formData = Object.fromEntries(new FormData(consultationForm).entries());

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      try {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const result = await readJsonResponse(response);
        if (!response.ok) throw new Error(result.error || 'Unable to submit request.');

        consultationForm.reset();
        showConsultationMessage('Thank you. We received your request and will contact you soon.');
        setTimeout(closeConsultationForm, 1800);
      } catch (error) {
        showConsultationMessage(error.message || 'Something went wrong. Please try again.', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Request';
        }
      }
    });
  }

  // ─── TESTIMONIAL SLIDER ───
  // Service college lists
  const collegeModal = document.getElementById('collegeModal');
  const collegeModalTitle = document.getElementById('collegeModalTitle');
  const collegeModalText = document.getElementById('collegeModalText');
  const collegeList = document.getElementById('collegeList');
  const serviceColleges = {
    boarding: {
      title: 'Boarding School Colleges',
      text: 'Popular boarding schools and pre-university institutions families often explore with our advisors.',
      colleges: [
        ['The Doon School', 'Dehradun, India'],
        ['Mayo College', 'Ajmer, India'],
        ['Welham Girls School', 'Dehradun, India'],
        ['Scindia School', 'Gwalior, India'],
        ['Eton College', 'Windsor, United Kingdom'],
        ['Winchester College', 'Winchester, United Kingdom']
      ]
    },
    undergraduate: {
      title: 'Undergraduate Colleges',
      text: 'Top undergraduate universities students commonly target for strong global admissions outcomes.',
      colleges: [
         ['Ashoka University', 'Sonipat, India'],
  ['OP Jindal Global University', 'Sonipat, India'],
  ['Christ University', 'Bengaluru, India'],
  ['Amity University', 'Noida, India'],
  ['Shiv Nadar University', 'Greater Noida, India'],
  ['Symbiosis International University', 'Pune, India']
      ]
    },
    mba: {
      title: 'MBA Colleges',
      text: 'Leading business schools for MBA candidates building competitive applications.',
      colleges: [
        ['Indian School of Business (ISB)', 'Hyderabad and Mohali, India'],
  ['SP Jain Institute of Management and Research (SPJIMR)', 'Mumbai, India'],
  ['Narsee Monjee Institute of Management Studies (NMIMS)', 'Mumbai, India'],
  ['Symbiosis Institute of Business Management (SIBM)', 'Pune, India'],
  ['Great Lakes Institute of Management', 'Chennai, India'],
  ['Xavier Institute of Management (XIMB)', 'Bhubaneswar, India']
      ]
    },
    postgraduate: {
      title: 'Postgraduate Colleges',
      text: 'Universities known for strong master’s, doctoral, and professional graduate programmes.',
      colleges: [
        ['Amity University', 'Noida, India'],
    ['Lovely Professional University', 'Punjab, India'],
    ['SRM Institute of Science and Technology', 'Chennai, India'],
    ['Vellore Institute of Technology (VIT)', 'Vellore, India'],
    ['Manipal Academy of Higher Education', 'Manipal, India'],
    ['OP Jindal Global University', 'Sonipat, India']
      ]
    }
  };

  function openCollegeList(serviceKey) {
    const service = serviceColleges[serviceKey];
    if (!collegeModal || !service) return;

    collegeModalTitle.textContent = service.title;
    collegeModalText.textContent = service.text;
    collegeList.innerHTML = service.colleges.map(([name, location]) => `
      <div class="college-item">
        <strong>${name}</strong>
        <span>${location}</span>
      </div>
    `).join('');

    collegeModal.classList.add('open');
    collegeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeButton = collegeModal.querySelector('[data-close-colleges]');
    if (closeButton) closeButton.focus();
  }

  function closeCollegeList() {
    if (!collegeModal) return;
    collegeModal.classList.remove('open');
    collegeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.college-list-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCollegeList(btn.dataset.service);
    });
  });

  document.querySelectorAll('[data-close-colleges]').forEach(btn => {
    btn.addEventListener('click', closeCollegeList);
  });

  let currentSlide = 0;
  const totalSlides = 4;
  const slides = document.getElementById('slides');
  const dotsContainer = document.getElementById('dots');

  // Build dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }

  function goToSlide(n) {
    currentSlide = (n + totalSlides) % totalSlides;
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  function changeSlide(dir) { goToSlide(currentSlide + dir); }

  // Auto-play slider
  let autoPlay = setInterval(() => changeSlide(1), 5000);
  slides.parentElement.addEventListener('mouseenter', () => clearInterval(autoPlay));
  slides.parentElement.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => changeSlide(1), 5000);
  });

  // ─── SCROLL ANIMATIONS ───
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ─── COUNTER ANIMATION ───
  function animateCounter(el, target, suffix = '') {
    const start = Date.now();
    const duration = 1600;
    const isFloat = target.toString().includes('.');

    function update() {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = isFloat ? (target * eased).toFixed(1) : Math.floor(target * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.getAttribute('data-count');
        const suffix = el.getAttribute('data-suffix') || '';
        animateCounter(el, parseFloat(text), suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  // Set up counters
  const statNums = document.querySelectorAll('.stat-item .num');
  const counts = [5, 7.5, 400, 120];
  const suffixes = ['+', 'Cr+', '+', '+'];
  const prefixes = ['', '$', '', ''];
  statNums.forEach((el, i) => {
    el.setAttribute('data-count', counts[i]);
    el.setAttribute('data-suffix', suffixes[i]);
    el.setAttribute('data-prefix', prefixes[i]);
    counterObserver.observe(el);
  });

  // ─── ADMIN PANEL WITH AUTHENTICATION ───
  let adminAuthenticated = false;
  let allBookings = [];
  let activeFilter = 'all';

  // Ctrl+Shift+A keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      if (adminAuthenticated) {
        openAdmin();
      } else {
        showAdminLogin();
      }
    }
  });

  function showAdminLogin() {
    const adminPanel = document.getElementById('adminPanel');
    const adminLogin = document.getElementById('adminLogin');
    const adminDashboard = document.getElementById('adminDashboard');
    if (!adminPanel) return;
    
    adminPanel.classList.add('active');
    adminPanel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    adminLogin.style.display = 'flex';
    adminDashboard.style.display = 'none';
    
    const passwordField = document.getElementById('adminPassword');
    if (passwordField) {
      passwordField.focus();
      passwordField.value = '';
    }
  }

  function openAdmin() {
    if (!adminAuthenticated) {
      showAdminLogin();
      return;
    }
    
    const adminPanel = document.getElementById('adminPanel');
    const adminLogin = document.getElementById('adminLogin');
    const adminDashboard = document.getElementById('adminDashboard');
    if (!adminPanel) return;
    
    adminPanel.classList.add('active');
    adminPanel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    adminLogin.style.display = 'none';
    adminDashboard.style.display = 'flex';
    loadAdminData();
  }

  function closeAdmin() {
    const adminPanel = document.getElementById('adminPanel');
    if (!adminPanel) return;
    adminPanel.classList.remove('active');
    adminPanel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    adminAuthenticated = false;
  }

  async function handleAdminAuth(e) {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    const errorEl = document.getElementById('adminError');
    
    if (!password) {
      errorEl.textContent = 'Please enter a password';
      errorEl.classList.add('show');
      return;
    }

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      const result = await readJsonResponse(response);
      
      if (!response.ok) {
        throw new Error(result.error || 'Authentication failed');
      }

      adminAuthenticated = true;
      errorEl.classList.remove('show');
      
      const adminLogin = document.getElementById('adminLogin');
      const adminDashboard = document.getElementById('adminDashboard');
      adminLogin.style.display = 'none';
      adminDashboard.style.display = 'flex';
      loadAdminData();
    } catch (err) {
      errorEl.textContent = err.message || 'Invalid password';
      errorEl.classList.add('show');
    }
  }

  const adminPanel = document.getElementById('adminPanel');
  if (adminPanel) {
    adminPanel.addEventListener('click', function(e) {
      if (e.target === this) closeAdmin();
    });
  }

  async function loadAdminData() {
    const body = document.getElementById('adminBody');
    if (!body) return;
    body.innerHTML = '<div class="admin-loading">⏳ Loading bookings from database…</div>';
    try {
      const response = await fetch('/api/bookings');
      const result = await readJsonResponse(response);
      if (!response.ok) throw new Error(result.error || 'Unable to load bookings.');
      const bookings = result.bookings || [];
      allBookings = bookings;
      renderAdmin(bookings);
    } catch(err) {
      body.innerHTML = '<div class="admin-loading">❌ Error loading data: ' + err.message + '</div>';
    }
  }

  function filterBookings(f, btn) {
    activeFilter = f;
    document.querySelectorAll('.admin-filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = f === 'all' ? allBookings : allBookings.filter(b => b.status === f);
    renderTable(filtered);
  }

  function renderAdmin(bookings) {
    const pending   = bookings.filter(b => b.status === 'pending').length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const done      = bookings.filter(b => b.status === 'done').length;

    document.getElementById('adminCount').textContent = bookings.length + ' total booking' + (bookings.length !== 1 ? 's' : '');

    const body = document.getElementById('adminBody');

    if (bookings.length === 0) {
      body.innerHTML = `<div class="admin-empty"><div class="empty-icon">📭</div><h3>No Bookings Yet</h3><p>When users book consultations, they will appear here.</p></div>`;
      return;
    }

    body.innerHTML = `
      <div class="admin-stats">
        <div class="admin-stat-card"><div class="asn">${bookings.length}</div><div class="asl">Total Bookings</div></div>
        <div class="admin-stat-card"><div class="asn" style="color:#e65100">${pending}</div><div class="asl">Pending</div></div>
        <div class="admin-stat-card"><div class="asn" style="color:#2e7d32">${confirmed}</div><div class="asl">Confirmed</div></div>
        <div class="admin-stat-card"><div class="asn" style="color:#1565c0">${done}</div><div class="asl">Completed</div></div>
      </div>
      <div id="tableWrap"></div>`;

    renderTable(activeFilter === 'all' ? bookings : bookings.filter(b => b.status === activeFilter));
  }

  function renderTable(bookings) {
    const wrap = document.getElementById('tableWrap');
    if (!wrap) return;

    if (bookings.length === 0) {
      wrap.innerHTML = '<div class="admin-empty"><div class="empty-icon">🔍</div><p>No bookings match this filter.</p></div>';
      return;
    }

    const rows = bookings.map((b, idx) => {
      const date = b.bookedAt ? new Date(b.bookedAt).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'}) : '—';
      const statusOpts = ['pending','confirmed','done','cancelled'];
      const statusMenu = statusOpts.map(s =>
        `<option value="${s}" ${b.status===s?'selected':''}>${s.charAt(0).toUpperCase()+s.slice(1)}</option>`
      ).join('');

      return `
        <tr>
          <td>
            <div class="td-name">${esc(b.name)}</div>
            <div class="td-id">${esc(b.id)}</div>
          </td>
          <td>${esc(b.email)}<br><span style="font-size:0.78rem;color:var(--muted)">${esc(b.phone)}</span></td>
          <td class="td-service">${esc(b.service)}</td>
          <td>${esc(b.date)}<br><span style="font-size:0.78rem;color:var(--muted)">${esc(b.time)}</span></td>
          <td>
            <select class="status-badge ${b.status}" onchange="updateStatus('${b.id}', this)">
              ${statusMenu}
            </select>
          </td>
          <td>${esc(date)}</td>
          <td>
            <button class="action-btn" onclick="toggleDetail('detail-${b.id}')">🔍 View</button>
            <button class="action-btn del" onclick="deleteBooking('${b.id}')">🗑</button>
          </td>
        </tr>
        <tr class="detail-row" id="detail-${b.id}">
          <td colspan="7" class="detail-cell">
            <div class="detail-grid">
              <div class="detail-item"><label>City</label><span>${esc(b.city||'—')}</span></div>
              <div class="detail-item"><label>Meeting Mode</label><span>${esc(b.mode||'—')}</span></div>
              <div class="detail-item"><label>Education Level</label><span>${esc(b.edu||'—')}</span></div>
              <div class="detail-item"><label>Target Year</label><span>${esc(b.year||'—')}</span></div>
              <div class="detail-item"><label>Booked At</label><span>${b.bookedAt ? new Date(b.bookedAt).toLocaleString('en-IN') : '—'}</span></div>
            </div>
            ${b.goals ? `<div class="goals-text"><strong>Goals:</strong> ${esc(b.goals)}</div>` : ''}
          </td>
        </tr>`;
    }).join('');

    wrap.innerHTML = `
      <table class="booking-table">
        <thead><tr>
          <th>Name / ID</th><th>Contact</th><th>Service</th>
          <th>Appointment</th><th>Status</th><th>Booked On</th><th>Actions</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  }

  function esc(str) {
    if (!str) return '—';
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function toggleDetail(id) {
    const row = document.getElementById(id);
    if (row) row.classList.toggle('open');
  }

  async function updateStatus(bookingId, selectEl) {
    const newStatus = selectEl.value;
    selectEl.className = 'status-badge ' + newStatus;
    try {
      const response = await fetch(`/api/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await readJsonResponse(response);
      if (!response.ok) throw new Error(result.error || 'Status update failed.');
      const bookings = allBookings.map(b => b.id === bookingId ? result.booking : b);
      allBookings = bookings;
    } catch(err) { console.error('Status update failed:', err); }
  }

  async function deleteBooking(bookingId) {
    if (!confirm('Delete this booking? This cannot be undone.')) return;
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, { method: 'DELETE' });
      const result = await readJsonResponse(response);
      if (!response.ok) throw new Error(result.error || 'Delete failed.');
      const bookings = allBookings.filter(b => b.id !== bookingId);
      allBookings = bookings;
      renderAdmin(bookings);
    } catch(err) { console.error('Delete failed:', err); }
  }
