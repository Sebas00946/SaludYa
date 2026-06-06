/* SaludYa — Reservar Cita */

let bookingState = {
  step: 1,
  selectedDate: null,
  selectedDoctor: null,
  selectedSlot: null,
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear()
};

function renderReservar() {
  bookingState = { step: 1, selectedDate: null, selectedDoctor: null, selectedSlot: null, currentMonth: new Date().getMonth(), currentYear: new Date().getFullYear() };

  const session = DB.getSession();
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="reservar-layout">
      <!-- NavBar -->
      <nav class="navbar">
        <div class="navbar-logo">
          <span class="logo-icon">🏥</span>
          <span>SaludYa</span>
        </div>
        <div class="navbar-menu">
          <a href="#/dashboard">Inicio</a>
          <a href="#/reservar" class="active">Reservar Cita</a>
        </div>
        <div class="navbar-user" onclick="document.getElementById('user-dropdown-2').classList.toggle('show')">
          <div class="avatar">${getInitials(session.name)}</div>
          <span class="user-name">${session.name.split(' ')[0]}</span>
          <div class="user-dropdown" id="user-dropdown-2">
            <a href="#/dashboard">🏠 Dashboard</a>
            <a href="#" onclick="DB.logout(); window.location.hash='#/login';">🚪 Cerrar sesión</a>
          </div>
        </div>
      </nav>

      <!-- Steps Breadcrumb -->
      <div class="booking-steps">
        <div class="booking-step ${bookingState.step >= 1 ? 'active' : ''}" id="bstep-1">
          <span class="step-num">1</span>
          <span>Fecha</span>
        </div>
        <div class="step-separator"></div>
        <div class="booking-step ${bookingState.step >= 2 ? 'active' : ''}" id="bstep-2">
          <span class="step-num">2</span>
          <span>Médico y Horario</span>
        </div>
        <div class="step-separator"></div>
        <div class="booking-step ${bookingState.step >= 3 ? 'active' : ''}" id="bstep-3">
          <span class="step-num">3</span>
          <span>Confirmación</span>
        </div>
      </div>

      <!-- Content -->
      <div class="booking-content">
        <div class="booking-main" id="booking-main">
          ${renderCalendar()}
        </div>
        <div class="booking-summary">
          <h3>Resumen de Cita</h3>
          <div class="summary-item">
            <span class="label">Fecha</span>
            <span class="value ${!bookingState.selectedDate ? 'empty' : ''}" id="sum-date">${bookingState.selectedDate ? formatDateShort(bookingState.selectedDate) : 'Sin seleccionar'}</span>
          </div>
          <div class="summary-item">
            <span class="label">Médico</span>
            <span class="value empty" id="sum-doctor">Sin seleccionar</span>
          </div>
          <div class="summary-item">
            <span class="label">Hora</span>
            <span class="value empty" id="sum-time">Sin seleccionar</span>
          </div>
          <div class="summary-item">
            <span class="label">Especialidad</span>
            <span class="value empty" id="sum-specialty">Sin seleccionar</span>
          </div>
          <textarea id="booking-reason" placeholder="Motivo de consulta (obligatorio)..." disabled></textarea>
          <button class="btn btn-primary" id="btn-confirm-booking" disabled>✓ Confirmar Cita</button>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div class="modal-overlay" id="booking-success-modal">
      <div class="modal" style="text-align:center;">
        <div style="font-size:64px; margin-bottom:16px;">✅</div>
        <h3 style="color:var(--success); margin-bottom:8px;">¡Cita Agendada!</h3>
        <p class="text-sm text-gray mb-2" id="success-number"></p>
        <p class="text-sm" id="success-details"></p>
        <div style="display:flex; gap:12px; justify-content:center; margin-top:24px;">
          <button class="btn btn-primary" onclick="window.location.hash='#/dashboard'">Ver Mis Citas</button>
          <button class="btn btn-secondary" onclick="renderReservar()">Agendar Otra</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-confirm-booking').addEventListener('click', confirmBooking);
}

function renderCalendar() {
  const { currentMonth, currentYear } = bookingState;
  const availableDates = DB.getAllAvailableDates();
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  let calendarDays = '';

  // Day headers
  dayNames.forEach(d => {
    calendarDays += `<div class="calendar-day-header">${d}</div>`;
  });

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    calendarDays += '<div class="calendar-day empty"></div>';
  }

  // Days
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isPast = dateStr < todayStr;
    const isToday = dateStr === todayStr;
    const isSelected = dateStr === bookingState.selectedDate;
    const hasAvailability = availableDates.includes(dateStr);

    let classes = 'calendar-day';
    if (isPast) classes += ' disabled';
    if (isToday) classes += ' today';
    if (isSelected) classes += ' selected';
    if (hasAvailability && !isPast) classes += ' has-availability';

    calendarDays += `<div class="${classes}" ${!isPast ? `onclick="selectDate('${dateStr}')"` : ''}>${d}</div>`;
  }

  return `
    <div class="calendar-container">
      <div class="calendar-header">
        <button onclick="changeMonth(-1)" class="btn btn-ghost btn-sm">← Anterior</button>
        <h3>${monthNames[currentMonth]} ${currentYear}</h3>
        <button onclick="changeMonth(1)" class="btn btn-ghost btn-sm">Siguiente →</button>
      </div>
      <div class="calendar-grid">
        ${calendarDays}
      </div>
      <p class="text-xs text-gray mt-2" style="text-align:center;">Los días con <span style="color:var(--teal);">●</span> tienen disponibilidad</p>
    </div>
    <div id="doctors-container"></div>
  `;
}

function changeMonth(direction) {
  bookingState.currentMonth += direction;
  if (bookingState.currentMonth > 11) { bookingState.currentMonth = 0; bookingState.currentYear++; }
  if (bookingState.currentMonth < 0) { bookingState.currentMonth = 11; bookingState.currentYear--; }

  document.getElementById('booking-main').innerHTML = renderCalendar();
}

function selectDate(dateStr) {
  bookingState.selectedDate = dateStr;
  bookingState.selectedDoctor = null;
  bookingState.selectedSlot = null;

  // Update summary
  document.getElementById('sum-date').textContent = formatDateShort(dateStr);
  document.getElementById('sum-date').classList.remove('empty');
  document.getElementById('sum-doctor').textContent = 'Sin seleccionar';
  document.getElementById('sum-doctor').classList.add('empty');
  document.getElementById('sum-time').textContent = 'Sin seleccionar';
  document.getElementById('sum-time').classList.add('empty');

  // Update calendar visual
  document.querySelectorAll('.calendar-day').forEach(el => el.classList.remove('selected'));
  event.target.classList.add('selected');

  // Update step indicator
  document.getElementById('bstep-1').classList.add('completed');
  document.getElementById('bstep-2').classList.add('active');

  // Load doctors
  loadDoctorsForDate(dateStr);
}

function loadDoctorsForDate(dateStr) {
  const doctors = DB.getDoctors();
  const container = document.getElementById('doctors-container');

  let html = '<div class="doctors-section">';
  html += '<h3 style="margin-bottom:16px;">Selecciona Médico y Horario</h3>';

  // Specialty filters
  const specialties = [...new Set(doctors.map(d => d.specialty))];
  html += '<div class="specialty-filters">';
  html += '<button class="pill active" onclick="filterDoctors(null)">Todas</button>';
  specialties.forEach(s => {
    html += `<button class="pill" onclick="filterDoctors('${s}')">${s}</button>`;
  });
  html += '</div>';

  html += '<div class="doctor-cards" id="doctor-cards">';

  doctors.forEach(doctor => {
    const slots = DB.getSlots(doctor.id, dateStr);
    const available = slots.filter(s => s.status === 'disponible');

    if (slots.length === 0) return;

    html += `
      <div class="doctor-card" data-specialty="${doctor.specialty}">
        <div class="doctor-card-header">
          <div class="avatar avatar-lg">${getInitials(doctor.name)}</div>
          <div class="doctor-info">
            <h4>${doctor.name}</h4>
            <p class="specialty">${doctor.specialty}</p>
            <p class="rating">${'★'.repeat(Math.floor(doctor.rating))}${'☆'.repeat(5 - Math.floor(doctor.rating))} ${doctor.rating}</p>
          </div>
          <span class="availability-count">${available.length} slots libres</span>
        </div>
        <div class="slots-grid">
          ${slots.map(s => `
            <div class="slot-pill ${s.status === 'disponible' ? 'available' : 'occupied'}" 
                 ${s.status === 'disponible' ? `onclick="selectSlot(${s.id}, ${doctor.id}, '${s.start_time}', '${doctor.name}', '${doctor.specialty}')"` : ''}
                 title="${s.status !== 'disponible' ? 'Horario no disponible' : s.start_time + ' - ' + s.end_time}">
              ${s.start_time}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });

  html += '</div>';

  // If no availability, show suggestions
  const allAvail = doctors.some(d => DB.getSlots(d.id, dateStr).some(s => s.status === 'disponible'));
  if (!allAvail) {
    const allDates = DB.getAllAvailableDates().filter(d => d > dateStr).slice(0, 5);
    html += `
      <div class="suggestions-panel">
        <h4>💡 No hay disponibilidad para esta fecha</h4>
        <p class="text-sm" style="margin-bottom:12px;">Fechas próximas sugeridas:</p>
        <div class="suggestion-dates">
          ${allDates.map(d => `<button class="suggestion-date" onclick="selectDate('${d}')">${formatDateShort(d)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  html += '</div>';
  container.innerHTML = html;
}

function filterDoctors(specialty) {
  document.querySelectorAll('.specialty-filters .pill').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');

  document.querySelectorAll('.doctor-card').forEach(card => {
    if (!specialty || card.dataset.specialty === specialty) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

function selectSlot(slotId, doctorId, time, doctorName, specialty) {
  bookingState.selectedSlot = slotId;
  bookingState.selectedDoctor = doctorId;

  // Update UI
  document.querySelectorAll('.slot-pill').forEach(p => p.classList.remove('selected'));
  event.target.classList.add('selected');

  // Update summary
  document.getElementById('sum-doctor').textContent = doctorName;
  document.getElementById('sum-doctor').classList.remove('empty');
  document.getElementById('sum-time').textContent = time;
  document.getElementById('sum-time').classList.remove('empty');
  document.getElementById('sum-specialty').textContent = specialty;
  document.getElementById('sum-specialty').classList.remove('empty');

  // Enable confirm
  document.getElementById('booking-reason').disabled = false;
  document.getElementById('btn-confirm-booking').disabled = false;

  // Update steps
  document.getElementById('bstep-2').classList.add('completed');
  document.getElementById('bstep-3').classList.add('active');
}

function confirmBooking() {
  const reason = document.getElementById('booking-reason').value;
  if (!reason.trim()) {
    showToast('Escribe el motivo de consulta', 'error');
    return;
  }

  const session = DB.getSession();
  const result = DB.createAppointment(session.id, bookingState.selectedSlot, reason);

  if (result.success) {
    document.getElementById('success-number').textContent = `Número de cita: ${result.appointment.appointment_number}`;
    document.getElementById('success-details').textContent = `${formatDateShort(result.appointment.date)} · ${result.appointment.time}`;
    document.getElementById('booking-success-modal').classList.add('active');
    showToast('¡Cita agendada exitosamente!', 'success');
  } else {
    showToast(result.message || 'Error al agendar', 'error');
  }
}
