/* SaludYa — Simulación de Base de Datos con localStorage */

const DB = {
  // Keys
  USERS_KEY: 'saludya_users',
  DOCTORS_KEY: 'saludya_doctors',
  SLOTS_KEY: 'saludya_slots',
  APPOINTMENTS_KEY: 'saludya_appointments',
  AUDIT_KEY: 'saludya_audit',
  SESSION_KEY: 'saludya_session',
  COUNTER_KEY: 'saludya_counter',

  // Initialize with seed data
  init() {
    if (!localStorage.getItem(this.USERS_KEY)) {
      this.seed();
    }
  },

  seed() {
    // Users
    const users = [
      { id: 1, name: 'Laura Martínez', email: 'laura.martinez@email.com', password: 'SaludYa2026!', role: 'paciente', phone: '3001234567', document_id: '1075000001', is_active: true, created_at: '2026-05-01T10:00:00' },
      { id: 2, name: 'Pedro Ramírez', email: 'pedro.ramirez@email.com', password: 'SaludYa2026!', role: 'paciente', phone: '3009876543', document_id: '1075000002', is_active: true, created_at: '2026-05-05T11:00:00' },
      { id: 3, name: 'Dr. Andrés Rodríguez', email: 'dr.rodriguez@saludya.com', password: 'MedYa2026!', role: 'medico', phone: '3005551234', document_id: '1075000003', is_active: true, created_at: '2026-04-15T09:00:00' },
      { id: 4, name: 'Dra. Carolina Ospina', email: 'dra.ospina@saludya.com', password: 'MedYa2026!', role: 'medico', phone: '3005555678', document_id: '1075000004', is_active: true, created_at: '2026-04-15T09:00:00' },
      { id: 5, name: 'Admin SaludYa', email: 'admin@saludya.com', password: 'AdminYa2026!', role: 'administrador', phone: '3005550000', document_id: '1075000005', is_active: true, created_at: '2026-04-01T08:00:00' }
    ];

    // Doctors
    const doctors = [
      { id: 1, user_id: 3, specialty: 'Medicina General', bio: '15 años de experiencia en atención primaria', consultation_duration_min: 15, medical_license: 'RM-12345', rating: 4.8 },
      { id: 2, user_id: 4, specialty: 'Odontología', bio: 'Especialista en ortodoncia y estética dental', consultation_duration_min: 15, medical_license: 'RM-67890', rating: 4.6 }
    ];

    // Generate slots for next 14 days
    const slots = this.generateSlots(doctors);

    // Appointments
    const appointments = [
      { id: 1, appointment_number: 'SAL-2026-0001', patient_id: 1, doctor_id: 1, slot_id: null, reason: 'Control de rutina', status: 'confirmada', date: '2026-06-09', time: '08:00', created_at: '2026-06-05T14:30:00', cancelled_at: null, cancellation_reason: null, completed_at: null },
      { id: 2, appointment_number: 'SAL-2026-0002', patient_id: 2, doctor_id: 2, reason: 'Limpieza dental', status: 'confirmada', date: '2026-06-09', time: '09:00', created_at: '2026-06-05T15:00:00', cancelled_at: null, cancellation_reason: null, completed_at: null },
      { id: 3, appointment_number: 'SAL-2026-0003', patient_id: 1, doctor_id: 2, reason: 'Revisión ortodoncia', status: 'completada', date: '2026-06-03', time: '10:00', created_at: '2026-06-01T09:00:00', cancelled_at: null, cancellation_reason: null, completed_at: '2026-06-03T10:20:00' },
      { id: 4, appointment_number: 'SAL-2026-0004', patient_id: 2, doctor_id: 1, reason: 'Dolor de cabeza', status: 'cancelada', date: '2026-06-02', time: '14:00', created_at: '2026-05-30T16:00:00', cancelled_at: '2026-06-01T10:00:00', cancellation_reason: 'Compromiso laboral', completed_at: null },
      { id: 5, appointment_number: 'SAL-2026-0005', patient_id: 1, doctor_id: 1, reason: 'Chequeo general', status: 'noshow', date: '2026-06-01', time: '08:30', created_at: '2026-05-28T11:00:00', cancelled_at: null, cancellation_reason: null, completed_at: null }
    ];

    // Audit logs
    const audit = [
      { id: 1, user_id: 1, action: 'login_exitoso', entity_type: 'session', entity_id: null, details: {}, ip_address: '192.168.1.10', created_at: '2026-06-05T14:28:00' },
      { id: 2, user_id: 1, action: 'cita_creada', entity_type: 'appointment', entity_id: 1, details: { appointment_number: 'SAL-2026-0001' }, ip_address: '192.168.1.10', created_at: '2026-06-05T14:30:00' },
      { id: 3, user_id: 3, action: 'login_exitoso', entity_type: 'session', entity_id: null, details: {}, ip_address: '192.168.1.20', created_at: '2026-06-05T07:55:00' },
      { id: 4, user_id: 2, action: 'cita_cancelada', entity_type: 'appointment', entity_id: 4, details: { reason: 'Compromiso laboral' }, ip_address: '192.168.1.15', created_at: '2026-06-01T10:00:00' },
      { id: 5, user_id: 5, action: 'login_exitoso', entity_type: 'session', entity_id: null, details: {}, ip_address: '192.168.1.1', created_at: '2026-06-05T08:00:00' }
    ];

    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    localStorage.setItem(this.DOCTORS_KEY, JSON.stringify(doctors));
    localStorage.setItem(this.SLOTS_KEY, JSON.stringify(slots));
    localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(appointments));
    localStorage.setItem(this.AUDIT_KEY, JSON.stringify(audit));
    localStorage.setItem(this.COUNTER_KEY, JSON.stringify({ appointments: 5, users: 5, audit: 5 }));
  },

  generateSlots(doctors) {
    const slots = [];
    let slotId = 1;
    const today = new Date();

    doctors.forEach(doctor => {
      // Generate for next 14 days
      for (let d = 0; d < 14; d++) {
        const date = new Date(today);
        date.setDate(today.getDate() + d);
        const dayOfWeek = date.getDay(); // 0=Sunday

        // Skip Sunday
        if (dayOfWeek === 0) continue;

        // Doctor 1: Mon-Fri, Doctor 2: Mon, Wed, Fri
        if (doctor.id === 2 && ![1, 3, 5].includes(dayOfWeek)) continue;

        const dateStr = date.toISOString().split('T')[0];

        // Morning slots 08:00 - 12:00
        for (let h = 8; h < 12; h++) {
          for (let m = 0; m < 60; m += 15) {
            const startTime = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
            const endH = m + 15 >= 60 ? h + 1 : h;
            const endM = (m + 15) % 60;
            const endTime = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;

            // Randomly mark some as occupied for realism
            let status = 'disponible';
            if (d < 2 && Math.random() < 0.3) status = 'reservado';

            slots.push({
              id: slotId++,
              doctor_id: doctor.id,
              slot_date: dateStr,
              start_time: startTime,
              end_time: endTime,
              status: status,
              blocked_reason: null
            });
          }
        }

        // Afternoon slots 14:00 - 17:00
        for (let h = 14; h < 17; h++) {
          for (let m = 0; m < 60; m += 15) {
            const startTime = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
            const endH = m + 15 >= 60 ? h + 1 : h;
            const endM = (m + 15) % 60;
            const endTime = `${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}`;

            let status = 'disponible';
            if (d < 2 && Math.random() < 0.25) status = 'reservado';

            slots.push({
              id: slotId++,
              doctor_id: doctor.id,
              slot_date: dateStr,
              start_time: startTime,
              end_time: endTime,
              status: status,
              blocked_reason: null
            });
          }
        }
      }
    });

    return slots;
  },

  // CRUD Helpers
  getAll(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
  },

  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  getNextId(type) {
    const counters = JSON.parse(localStorage.getItem(this.COUNTER_KEY) || '{}');
    counters[type] = (counters[type] || 0) + 1;
    localStorage.setItem(this.COUNTER_KEY, JSON.stringify(counters));
    return counters[type];
  },

  // Auth
  login(email, password) {
    const users = this.getAll(this.USERS_KEY);
    const user = users.find(u => u.email === email && u.password === password && u.is_active);
    if (user) {
      const session = { id: user.id, name: user.name, email: user.email, role: user.role };
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
      this.addAudit(user.id, 'login_exitoso', 'session', null);
      return { success: true, user: session };
    }
    return { success: false, message: 'Credenciales inválidas' };
  },

  logout() {
    const session = this.getSession();
    if (session) {
      this.addAudit(session.id, 'logout', 'session', null);
    }
    localStorage.removeItem(this.SESSION_KEY);
  },

  getSession() {
    const data = localStorage.getItem(this.SESSION_KEY);
    return data ? JSON.parse(data) : null;
  },

  register(userData) {
    const users = this.getAll(this.USERS_KEY);
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'El email ya está registrado' };
    }
    const newUser = {
      id: this.getNextId('users'),
      ...userData,
      role: 'paciente',
      is_active: true,
      created_at: new Date().toISOString()
    };
    users.push(newUser);
    this.save(this.USERS_KEY, users);
    this.addAudit(newUser.id, 'registro', 'user', newUser.id);
    return { success: true, user: newUser };
  },

  // Appointments
  getMyAppointments(patientId) {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const doctors = this.getAll(this.DOCTORS_KEY);
    const users = this.getAll(this.USERS_KEY);

    return appointments
      .filter(a => a.patient_id === patientId)
      .map(a => {
        const doctor = doctors.find(d => d.id === a.doctor_id);
        const doctorUser = users.find(u => u.id === doctor?.user_id);
        return {
          ...a,
          doctor_name: doctorUser?.name || 'N/A',
          specialty: doctor?.specialty || 'N/A'
        };
      })
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  getDoctorAppointments(doctorId, date) {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const users = this.getAll(this.USERS_KEY);

    return appointments
      .filter(a => a.doctor_id === doctorId && a.date === date)
      .map(a => {
        const patient = users.find(u => u.id === a.patient_id);
        return { ...a, patient_name: patient?.name || 'N/A' };
      })
      .sort((a, b) => a.time.localeCompare(b.time));
  },

  createAppointment(patientId, slotId, reason) {
    const slots = this.getAll(this.SLOTS_KEY);
    const slot = slots.find(s => s.id === slotId);

    if (!slot || slot.status !== 'disponible') {
      return { success: false, message: 'El slot ya no está disponible' };
    }

    // Reserve slot
    slot.status = 'reservado';
    this.save(this.SLOTS_KEY, slots);

    // Create appointment
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const num = this.getNextId('appointments');
    const appointmentNumber = `SAL-2026-${String(num).padStart(4, '0')}`;

    const newAppointment = {
      id: num,
      appointment_number: appointmentNumber,
      patient_id: patientId,
      doctor_id: slot.doctor_id,
      slot_id: slotId,
      reason: reason,
      status: 'confirmada',
      date: slot.slot_date,
      time: slot.start_time,
      created_at: new Date().toISOString(),
      cancelled_at: null,
      cancellation_reason: null,
      completed_at: null
    };

    appointments.push(newAppointment);
    this.save(this.APPOINTMENTS_KEY, appointments);
    this.addAudit(patientId, 'cita_creada', 'appointment', num);

    return { success: true, appointment: newAppointment };
  },

  cancelAppointment(appointmentId, reason, userId) {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const apt = appointments.find(a => a.id === appointmentId);
    if (!apt) return { success: false, message: 'Cita no encontrada' };

    apt.status = 'cancelada';
    apt.cancelled_at = new Date().toISOString();
    apt.cancellation_reason = reason;
    this.save(this.APPOINTMENTS_KEY, appointments);

    // Free slot
    if (apt.slot_id) {
      const slots = this.getAll(this.SLOTS_KEY);
      const slot = slots.find(s => s.id === apt.slot_id);
      if (slot) {
        slot.status = 'disponible';
        this.save(this.SLOTS_KEY, slots);
      }
    }

    this.addAudit(userId, 'cita_cancelada', 'appointment', appointmentId);
    return { success: true };
  },

  completeAppointment(appointmentId, doctorUserId) {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const apt = appointments.find(a => a.id === appointmentId);
    if (!apt) return { success: false };

    apt.status = 'completada';
    apt.completed_at = new Date().toISOString();
    this.save(this.APPOINTMENTS_KEY, appointments);
    this.addAudit(doctorUserId, 'cita_completada', 'appointment', appointmentId);
    return { success: true };
  },

  markNoShow(appointmentId, doctorUserId) {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const apt = appointments.find(a => a.id === appointmentId);
    if (!apt) return { success: false };

    apt.status = 'noshow';
    this.save(this.APPOINTMENTS_KEY, appointments);
    this.addAudit(doctorUserId, 'noshow_registrado', 'appointment', appointmentId);
    return { success: true };
  },

  // Doctors
  getDoctors() {
    const doctors = this.getAll(this.DOCTORS_KEY);
    const users = this.getAll(this.USERS_KEY);
    return doctors.map(d => {
      const user = users.find(u => u.id === d.user_id);
      return { ...d, name: user?.name || 'N/A' };
    });
  },

  getDoctorByUserId(userId) {
    const doctors = this.getAll(this.DOCTORS_KEY);
    return doctors.find(d => d.user_id === userId);
  },

  getSlots(doctorId, date) {
    const slots = this.getAll(this.SLOTS_KEY);
    return slots.filter(s => s.doctor_id === doctorId && s.slot_date === date);
  },

  getAvailableDates(doctorId) {
    const slots = this.getAll(this.SLOTS_KEY);
    const today = new Date().toISOString().split('T')[0];
    const dates = new Set();
    slots.forEach(s => {
      if (s.doctor_id === doctorId && s.status === 'disponible' && s.slot_date >= today) {
        dates.add(s.slot_date);
      }
    });
    return Array.from(dates).sort();
  },

  getAllAvailableDates() {
    const slots = this.getAll(this.SLOTS_KEY);
    const today = new Date().toISOString().split('T')[0];
    const dates = new Set();
    slots.forEach(s => {
      if (s.status === 'disponible' && s.slot_date >= today) {
        dates.add(s.slot_date);
      }
    });
    return Array.from(dates);
  },

  // Admin
  getAllUsers() {
    return this.getAll(this.USERS_KEY).map(u => {
      const { password, ...safe } = u;
      return safe;
    });
  },

  changeUserRole(userId, newRole) {
    const users = this.getAll(this.USERS_KEY);
    const user = users.find(u => u.id === userId);
    if (user) {
      user.role = newRole;
      this.save(this.USERS_KEY, users);
      this.addAudit(5, 'cambio_rol', 'user', userId);
      return { success: true };
    }
    return { success: false };
  },

  getStats() {
    const appointments = this.getAll(this.APPOINTMENTS_KEY);
    const users = this.getAll(this.USERS_KEY);
    const doctors = this.getAll(this.DOCTORS_KEY);

    const now = new Date();
    const monthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const monthAppointments = appointments.filter(a => a.created_at.startsWith(monthStr));
    const noShows = monthAppointments.filter(a => a.status === 'noshow');
    const cancelled = monthAppointments.filter(a => a.status === 'cancelada');

    // Appointments by day of week
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const byDay = [0, 0, 0, 0, 0, 0, 0];
    appointments.forEach(a => {
      const d = new Date(a.date).getDay();
      byDay[d]++;
    });

    return {
      total_appointments_month: monthAppointments.length || appointments.length,
      noshow_rate: appointments.length ? ((noShows.length / appointments.length) * 100).toFixed(1) : 0,
      cancellation_rate: appointments.length ? ((cancelled.length / appointments.length) * 100).toFixed(1) : 0,
      active_doctors: doctors.length,
      active_patients: users.filter(u => u.role === 'paciente').length,
      appointments_by_day: dayNames.map((day, i) => ({ day, count: byDay[i] }))
    };
  },

  // Audit
  addAudit(userId, action, entityType, entityId) {
    const audit = this.getAll(this.AUDIT_KEY);
    audit.push({
      id: this.getNextId('audit'),
      user_id: userId,
      action: action,
      entity_type: entityType,
      entity_id: entityId,
      details: {},
      ip_address: '192.168.1.' + Math.floor(Math.random() * 254 + 1),
      created_at: new Date().toISOString()
    });
    this.save(this.AUDIT_KEY, audit);
  },

  getAuditLogs() {
    const logs = this.getAll(this.AUDIT_KEY);
    const users = this.getAll(this.USERS_KEY);
    return logs.map(l => {
      const user = users.find(u => u.id === l.user_id);
      return { ...l, user_name: user?.name || 'Sistema' };
    }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  // Block slot (doctor)
  blockSlot(slotId, reason, doctorUserId) {
    const slots = this.getAll(this.SLOTS_KEY);
    const slot = slots.find(s => s.id === slotId);
    if (slot) {
      slot.status = 'bloqueado';
      slot.blocked_reason = reason || 'Bloqueado por el médico';
      this.save(this.SLOTS_KEY, slots);
      this.addAudit(doctorUserId, 'slot_bloqueado', 'slot', slotId);
      return { success: true };
    }
    return { success: false };
  },

  // Reset database
  reset() {
    localStorage.removeItem(this.USERS_KEY);
    localStorage.removeItem(this.DOCTORS_KEY);
    localStorage.removeItem(this.SLOTS_KEY);
    localStorage.removeItem(this.APPOINTMENTS_KEY);
    localStorage.removeItem(this.AUDIT_KEY);
    localStorage.removeItem(this.SESSION_KEY);
    localStorage.removeItem(this.COUNTER_KEY);
    this.seed();
  }
};

// Initialize on load
DB.init();
