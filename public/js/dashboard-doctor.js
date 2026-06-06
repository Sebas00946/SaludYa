/* SaludYa — Panel Médico */

function renderMedico() {
  const session = DB.getSession();
  const doctor = DB.getDoctorByUserId(session.id);
  const today = new Date().toISOString().split('T')[0];
  const appointments = DB.getDoctorAppointments(doctor.id, today);
  const slots = DB.getSlots(doctor.id, today);

  const totalSlots = slots.length;
  const completedToday = appointments.filter(a => a.status === 'completada').length;
  const pendingToday = appointments.filter(a => a.status === 'confirmada' || a.status === 'pendiente').length;
  const noshowToday = appointments.filter(a => a.status === 'noshow').length;
  const occupiedSlots = slots.filter(s => s.status !== 'disponible').length;
  const occupationPct = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  // Monthly no-show rate
  const allAppointments = DB.getAll(DB.APPOINTMENTS_KEY).filter(a => a.doctor_id === doctor.id);
  const monthNoShows = allAppointments.filter(a => a.status === 'noshow').length;
  const monthRate = allAppointments.length > 0 ? Math.round((monthNoShows / allAppointments.length) * 100) : 0;

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="medico-layout">
      <!-- TopBar -->
      <div class="topbar-medico">
        <div class="logo">🏥 SaludYa</div>
        <div class="nav-links">
          <a href="#/medico" class="active">Agenda</a>
          <a href="#/medico" onclick="showDisponibilidad()">Disponibilidad</a>
          <a href="#/medico">Historial</a>
          <a href="#/medico">Reportes</a>
        </div>
        <div class="user-section">
          <span class="doctor-name">${session.name}</span>
          <button class="btn-logout" onclick="DB.logout(); window.location.hash='#/login'; showToast('Sesión cerrada');">Cerrar sesión</button>
        </div>
      </div>

      <!-- Stats -->
      <div class="medico-stats">
        <div class="medico-stat-card">
          <div class="stat-value">${appointments.length}</div>
          <div class="stat-label">Citas Hoy</div>
        </div>
        <div class="medico-stat-card">
          <div class="stat-value">${completedToday}</div>
          <div class="stat-label">Completadas</div>
        </div>
        <div class="medico-stat-card">
          <div class="stat-value">${pendingToday}</div>
          <div class="stat-label">Pendientes</div>
        </div>
        <div class="medico-stat-card">
          <div class="stat-value">${noshowToday}</div>
          <div class="stat-label">No-Show</div>
        </div>
        <div class="medico-stat-card">
          <div class="stat-value">${occupationPct}%</div>
          <div class="stat-label">Ocupación</div>
        </div>
        <div class="medico-stat-card">
          <div class="stat-value">${monthRate}%</div>
          <div class="stat-label">No-Show Mes</div>
        </div>
      </div>

      <!-- Agenda -->
      <div class="agenda-section">
        <div class="agenda-header">
          <div>
            <h2>Agenda del Día</h2>
            <span class="date-display">📅 ${formatDate(today)}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="showBlockSlotModal()">🚫 Bloquear Slot</button>
        </div>

        <div class="agenda-table-container">
          <table class="agenda-table">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Paciente</th>
                <th>Motivo</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="agenda-body">
              ${renderAgendaRows(slots, appointments, today)}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="medico-bottom-bar">
        <div class="summary">
          <strong>${completedToday}</strong> de <strong>${appointments.length}</strong> citas completadas
        </div>
        <div class="next-appointment">
          ${pendingToday > 0 ? `Próxima cita: ${appointments.find(a => a.status === 'confirmada')?.time || '--:--'}` : 'Todas las citas atendidas ✓'}
        </div>
      </div>
    </div>

    <!-- Block Slot Modal -->
    <div class="modal-overlay" id="block-slot-modal">
      <div class="modal">
        <button class="modal-close" onclick="closeBlockModal()">✕</button>
        <h3 style="margin-bottom:16px;">Bloquear Horario</h3>
        <div class="form-group">
          <label>Selecciona el slot</label>
          <select class="form-control" id="block-slot-select">
            ${slots.filter(s => s.status === 'disponible').map(s => `<option value="${s.id}">${s.start_time} - ${s.end_time}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Motivo (opcional)</label>
          <input type="text" class="form-control" id="block-reason" placeholder="Ej: Reunión administrativa">
        </div>
        <div style="display:flex; gap:12px; justify-content:flex-end;">
          <button class="btn btn-ghost" onclick="closeBlockModal()">Cancelar</button>
          <button class="btn btn-primary" onclick="confirmBlockSlot()">Bloquear</button>
        </div>
      </div>
    </div>
  `;
}

function renderAgendaRows(slots, appointments, today) {
  // Create a merged timeline
  const timeSlots = [];

  // Get morning and afternoon slots
  const orderedSlots = slots.sort((a, b) => a.start_time.localeCompare(b.start_time));

  orderedSlots.forEach(slot => {
    const apt = appointments.find(a => a.time === slot.start_time);

    if (apt) {
      timeSlots.push({
        time: slot.start_time,
        patient: apt.patient_name,
        reason: apt.reason,
        status: apt.status,
        appointmentId: apt.id,
        slotId: slot.id
      });
    } else if (slot.status === 'disponible') {
      timeSlots.push({
        time: slot.start_time,
        patient: '—',
        reason: '—',
        status: 'disponible',
        slotId: slot.id
      });
    } else if (slot.status === 'bloqueado') {
      timeSlots.push({
        time: slot.start_time,
        patient: '—',
        reason: slot.blocked_reason || 'Bloqueado',
        status: 'bloqueado',
        slotId: slot.id
      });
    }
  });

  // Only show a subset for readability
  const display = timeSlots.slice(0, 20);

  return display.map(row => `
    <tr>
      <td class="time-cell">${row.time}</td>
      <td>${row.patient}</td>
      <td>${row.reason}</td>
      <td>${getStatusBadge(row.status)}</td>
      <td class="action-buttons">
        ${row.status === 'confirmada' ? `
          <button class="btn-complete" onclick="completeApt(${row.appointmentId})">✓ Completar</button>
          <button class="btn-noshow" onclick="markNoShowApt(${row.appointmentId})">✗ No-show</button>
        ` : ''}
        ${row.status === 'disponible' ? `
          <button class="btn-block-slot" onclick="quickBlockSlot(${row.slotId})">Bloquear</button>
        ` : ''}
        ${row.status === 'completada' || row.status === 'noshow' || row.status === 'bloqueado' ? '—' : ''}
      </td>
    </tr>
  `).join('');
}

function completeApt(id) {
  const session = DB.getSession();
  DB.completeAppointment(id, session.id);
  showToast('Cita marcada como completada ✓', 'success');
  renderMedico();
}

function markNoShowApt(id) {
  const session = DB.getSession();
  DB.markNoShow(id, session.id);
  showToast('No-show registrado', 'warning');
  renderMedico();
}

function showBlockSlotModal() {
  document.getElementById('block-slot-modal').classList.add('active');
}

function closeBlockModal() {
  document.getElementById('block-slot-modal').classList.remove('active');
}

function confirmBlockSlot() {
  const slotId = parseInt(document.getElementById('block-slot-select').value);
  const reason = document.getElementById('block-reason').value;
  const session = DB.getSession();
  DB.blockSlot(slotId, reason, session.id);
  closeBlockModal();
  showToast('Slot bloqueado', 'success');
  renderMedico();
}

function quickBlockSlot(slotId) {
  const session = DB.getSession();
  DB.blockSlot(slotId, 'Bloqueado por el médico', session.id);
  showToast('Slot bloqueado', 'success');
  renderMedico();
}

function showDisponibilidad() {
  // Simple alert for MVP
  showToast('Disponibilidad: Lun-Vie 08:00-12:00, 14:00-17:00 (15 min/slot)', 'success');
}
