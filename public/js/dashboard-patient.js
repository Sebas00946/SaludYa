/* SaludYa — Dashboard Paciente */

function renderDashboard() {
  const session = DB.getSession();
  const appointments = DB.getMyAppointments(session.id);
  const active = appointments.filter(a => a.status === 'confirmada' || a.status === 'pendiente');
  const completed = appointments.filter(a => a.status === 'completada');
  const noshow = appointments.filter(a => a.status === 'noshow');

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="dashboard-layout">
      <!-- NavBar -->
      <nav class="navbar">
        <div class="navbar-logo">
          <span class="logo-icon">🏥</span>
          <span>SaludYa</span>
        </div>
        <div class="navbar-menu">
          <a href="#/dashboard" class="active">Inicio</a>
          <a href="#/dashboard" onclick="document.getElementById('appointments-section').scrollIntoView({behavior:'smooth'})">Mis Citas</a>
          <a href="#/reservar">Buscar Médico</a>
        </div>
        <div class="navbar-user" id="user-menu-toggle">
          <div class="avatar">${getInitials(session.name)}</div>
          <span class="user-name">${session.name.split(' ')[0]}</span>
          <div class="user-dropdown" id="user-dropdown">
            <a href="#" onclick="event.preventDefault();">👤 Perfil</a>
            <a href="#" id="btn-logout">🚪 Cerrar sesión</a>
          </div>
        </div>
      </nav>

      <!-- Hero Banner -->
      <div class="hero-banner">
        <h2>${getGreeting()}, ${session.name.split(' ')[0]} 👋</h2>
        <div class="quick-actions">
          <div class="quick-action-card" onclick="window.location.hash='#/reservar'">
            <div class="icon">📅</div>
            <div class="label">Agendar Cita</div>
          </div>
          <div class="quick-action-card" onclick="document.getElementById('appointments-section').scrollIntoView({behavior:'smooth'})">
            <div class="icon">📋</div>
            <div class="label">Mis Citas</div>
          </div>
          <div class="quick-action-card" onclick="window.location.hash='#/reservar'">
            <div class="icon">🔍</div>
            <div class="label">Buscar Médico</div>
          </div>
          <div class="quick-action-card" onclick="document.getElementById('history-section').scrollIntoView({behavior:'smooth'})">
            <div class="icon">📊</div>
            <div class="label">Historial</div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="dashboard-content">
        <div class="main-panel">
          <!-- Active Appointments -->
          <div id="appointments-section">
            <div class="section-title">
              <span>📋 Próximas Citas</span>
              <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#/reservar'">+ Nueva Cita</button>
            </div>
            <div class="appointment-cards" id="active-appointments">
              ${active.length === 0 ? '<p class="text-gray text-sm" style="padding:20px;">No tienes citas activas. <a href="#/reservar">Agenda una cita</a></p>' : ''}
              ${active.map(a => `
                <div class="appointment-card">
                  <div class="appointment-info">
                    ${getStatusBadge(a.status)}
                    <p class="doctor-name">${a.doctor_name}</p>
                    <p class="specialty">${a.specialty}</p>
                    <div class="datetime">
                      <span>📅 ${formatDateShort(a.date)}</span>
                      <span>🕐 ${a.time}</span>
                    </div>
                    <p class="reason">💬 ${a.reason}</p>
                  </div>
                  <div class="appointment-actions">
                    <button class="btn btn-secondary btn-sm">Ver Detalle</button>
                    <button class="btn btn-danger btn-sm" onclick="cancelAppointment(${a.id})">Cancelar</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- History -->
          <div class="history-section" id="history-section" style="margin-top:32px;">
            <div class="section-title">📊 Historial de Citas</div>
            <div class="table-container">
              <table class="table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Médico</th>
                    <th>Especialidad</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  ${appointments.map(a => `
                    <tr>
                      <td>${formatDateShort(a.date)}</td>
                      <td>${a.doctor_name}</td>
                      <td>${a.specialty}</td>
                      <td>${getStatusBadge(a.status)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="sidebar-panel">
          <div class="reminder-card">
            <h4>⏰ Próxima Cita</h4>
            ${active.length > 0 ? `
              <p class="text-sm"><strong>${active[0].doctor_name}</strong></p>
              <p class="text-xs text-gray">${formatDateShort(active[0].date)} · ${active[0].time}</p>
              <div class="countdown" id="countdown">--:--:--</div>
            ` : '<p class="text-sm text-gray">Sin citas próximas</p>'}
          </div>

          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">${active.length}</div>
              <div class="stat-label">Citas Activas</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">${appointments.length}</div>
              <div class="stat-label">Total Histórico</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">${noshow.length}</div>
              <div class="stat-label">No Presentado</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cancel Modal -->
    <div class="modal-overlay" id="cancel-modal">
      <div class="modal">
        <button class="modal-close" onclick="closeCancelModal()">✕</button>
        <h3 style="margin-bottom:16px;">Cancelar Cita</h3>
        <p class="text-sm text-gray mb-2" id="cancel-info"></p>
        <div class="form-group">
          <label>Motivo de cancelación *</label>
          <textarea class="form-control" id="cancel-reason" placeholder="Escribe el motivo..." rows="3"></textarea>
        </div>
        <div style="display:flex; gap:12px; justify-content:flex-end;">
          <button class="btn btn-ghost" onclick="closeCancelModal()">Volver</button>
          <button class="btn btn-danger" id="confirm-cancel">Confirmar Cancelación</button>
        </div>
      </div>
    </div>
  `;

  // User dropdown
  document.getElementById('user-menu-toggle').addEventListener('click', () => {
    document.getElementById('user-dropdown').classList.toggle('show');
  });

  // Logout
  document.getElementById('btn-logout').addEventListener('click', (e) => {
    e.preventDefault();
    DB.logout();
    window.location.hash = '#/login';
    showToast('Sesión cerrada', 'success');
  });

  // Countdown timer
  if (active.length > 0) {
    updateCountdown(active[0].date, active[0].time);
    setInterval(() => updateCountdown(active[0].date, active[0].time), 1000);
  }
}

function updateCountdown(date, time) {
  const target = new Date(`${date}T${time}:00`);
  const now = new Date();
  const diff = target - now;
  const el = document.getElementById('countdown');
  if (!el) return;

  if (diff <= 0) {
    el.textContent = '¡Es ahora!';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  el.textContent = days > 0 ? `${days}d ${hours}h ${mins}m` : `${hours}h ${mins}m`;
}

let cancellingId = null;

function cancelAppointment(id) {
  cancellingId = id;
  const appointments = DB.getMyAppointments(DB.getSession().id);
  const apt = appointments.find(a => a.id === id);
  document.getElementById('cancel-info').textContent = `${apt.doctor_name} · ${formatDateShort(apt.date)} · ${apt.time}`;
  document.getElementById('cancel-modal').classList.add('active');

  document.getElementById('confirm-cancel').onclick = () => {
    const reason = document.getElementById('cancel-reason').value;
    if (!reason.trim()) {
      showToast('Escribe un motivo de cancelación', 'error');
      return;
    }
    DB.cancelAppointment(cancellingId, reason, DB.getSession().id);
    closeCancelModal();
    showToast('Cita cancelada exitosamente', 'success');
    renderDashboard();
  };
}

function closeCancelModal() {
  document.getElementById('cancel-modal').classList.remove('active');
  cancellingId = null;
}
