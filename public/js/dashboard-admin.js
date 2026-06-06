/* SaludYa — Panel Administrativo */

let adminView = 'dashboard';

function renderAdmin() {
  const session = DB.getSession();
  const stats = DB.getStats();

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="sidebar-logo">
          <h2>🏥 SaludYa</h2>
          <p class="subtitle">Panel Administrativo</p>
        </div>
        <nav class="sidebar-nav">
          <a href="#" class="${adminView === 'dashboard' ? 'active' : ''}" onclick="switchAdminView('dashboard', event)">
            <span class="nav-icon">📊</span> Dashboard
          </a>
          <a href="#" class="${adminView === 'reportes' ? 'active' : ''}" onclick="switchAdminView('reportes', event)">
            <span class="nav-icon">📈</span> Reportes
          </a>
          <a href="#" class="${adminView === 'usuarios' ? 'active' : ''}" onclick="switchAdminView('usuarios', event)">
            <span class="nav-icon">👥</span> Usuarios
          </a>
          <a href="#" class="${adminView === 'especialidades' ? 'active' : ''}" onclick="switchAdminView('especialidades', event)">
            <span class="nav-icon">🏥</span> Especialidades
          </a>
          <a href="#" class="${adminView === 'auditoria' ? 'active' : ''}" onclick="switchAdminView('auditoria', event)">
            <span class="nav-icon">📝</span> Auditoría
          </a>
          <a href="#" class="${adminView === 'exportar' ? 'active' : ''}" onclick="switchAdminView('exportar', event)">
            <span class="nav-icon">📥</span> Exportar
          </a>
        </nav>
        <div class="sidebar-footer">
          <div class="user-info">
            <div class="avatar">${getInitials(session.name)}</div>
            <div>
              <div class="name">${session.name}</div>
              <div class="role">Administrador</div>
            </div>
          </div>
          <button class="btn btn-ghost btn-sm btn-block" style="color:white; border-color:rgba(255,255,255,0.2);" onclick="DB.logout(); window.location.hash='#/login';">
            🚪 Cerrar sesión
          </button>
        </div>
      </aside>

      <!-- Main -->
      <main class="admin-main" id="admin-main-content">
        ${renderAdminContent(stats)}
      </main>
    </div>
  `;
}

function switchAdminView(view, event) {
  if (event) event.preventDefault();
  adminView = view;
  const stats = DB.getStats();
  document.getElementById('admin-main-content').innerHTML = renderAdminContent(stats);

  // Update active nav
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
  document.querySelector(`.sidebar-nav a[onclick*="${view}"]`)?.classList.add('active');
}

function renderAdminContent(stats) {
  switch (adminView) {
    case 'dashboard': return renderAdminDashboard(stats);
    case 'usuarios': return renderAdminUsuarios();
    case 'auditoria': return renderAdminAuditoria();
    case 'exportar': return renderAdminExportar();
    case 'reportes': return renderAdminDashboard(stats);
    case 'especialidades': return renderAdminEspecialidades();
    default: return renderAdminDashboard(stats);
  }
}

function renderAdminDashboard(stats) {
  const maxCount = Math.max(...stats.appointments_by_day.map(d => d.count), 1);

  return `
    <h1>📊 Dashboard General</h1>

    <!-- Metrics -->
    <div class="admin-metrics">
      <div class="metric-card">
        <div class="metric-header">
          <span class="metric-label">Citas del Mes</span>
          <span class="metric-icon">📅</span>
        </div>
        <div class="metric-value">${stats.total_appointments_month}</div>
        <div class="metric-progress">
          <div class="progress-bar"><div class="progress-fill" style="width:${Math.min(stats.total_appointments_month * 2, 100)}%"></div></div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <span class="metric-label">Tasa No-Show</span>
          <span class="metric-icon">⚠️</span>
        </div>
        <div class="metric-value" style="color:${stats.noshow_rate > 10 ? 'var(--danger)' : 'var(--success)'};">${stats.noshow_rate}%</div>
        <div class="metric-progress">
          <div class="progress-bar"><div class="progress-fill" style="width:${stats.noshow_rate}%; background:${stats.noshow_rate > 10 ? 'var(--danger)' : 'var(--success)'}"></div></div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <span class="metric-label">Cancelaciones</span>
          <span class="metric-icon">❌</span>
        </div>
        <div class="metric-value">${stats.cancellation_rate}%</div>
        <div class="metric-progress">
          <div class="progress-bar"><div class="progress-fill" style="width:${stats.cancellation_rate}%; background:var(--warning)"></div></div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <span class="metric-label">Médicos Activos</span>
          <span class="metric-icon">👨‍⚕️</span>
        </div>
        <div class="metric-value">${stats.active_doctors}</div>
      </div>
      <div class="metric-card">
        <div class="metric-header">
          <span class="metric-label">Pacientes</span>
          <span class="metric-icon">👥</span>
        </div>
        <div class="metric-value">${stats.active_patients}</div>
      </div>
    </div>

    <!-- Chart -->
    <div class="chart-container">
      <h3>📈 Citas por Día de la Semana</h3>
      <div class="bar-chart">
        ${stats.appointments_by_day.filter(d => d.day !== 'Domingo').map(d => `
          <div class="bar-item">
            <span class="bar-value">${d.count}</span>
            <div class="bar" style="height:${d.count > 0 ? (d.count / maxCount) * 160 : 4}px"></div>
            <span class="bar-label">${d.day.substring(0, 3)}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Recent Users -->
    <div class="admin-section">
      <h3>👥 Usuarios Recientes</h3>
      ${renderUsersTable(5)}
    </div>
  `;
}

function renderAdminUsuarios() {
  return `
    <h1>👥 Gestión de Usuarios</h1>
    ${renderUsersTable()}
  `;
}

function renderUsersTable(limit) {
  let users = DB.getAllUsers();
  if (limit) users = users.slice(0, limit);

  return `
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${users.map(u => `
            <tr>
              <td><strong>${u.name}</strong></td>
              <td class="text-sm">${u.email}</td>
              <td><span class="badge badge-role-${u.role === 'administrador' ? 'admin' : u.role}">${u.role}</span></td>
              <td><span class="badge ${u.is_active ? 'badge-confirmed' : 'badge-cancelled'}">${u.is_active ? 'Activo' : 'Inactivo'}</span></td>
              <td>
                <select class="form-control" style="padding:6px; font-size:12px; width:auto;" onchange="changeRole(${u.id}, this.value)">
                  <option value="paciente" ${u.role === 'paciente' ? 'selected' : ''}>Paciente</option>
                  <option value="medico" ${u.role === 'medico' ? 'selected' : ''}>Médico</option>
                  <option value="administrador" ${u.role === 'administrador' ? 'selected' : ''}>Admin</option>
                </select>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function changeRole(userId, newRole) {
  DB.changeUserRole(userId, newRole);
  showToast(`Rol actualizado a: ${newRole}`, 'success');
}

function renderAdminAuditoria() {
  const logs = DB.getAuditLogs().slice(0, 50);

  return `
    <h1>📝 Registros de Auditoría</h1>
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>Usuario</th>
            <th>Acción</th>
            <th>Entidad</th>
            <th>IP</th>
          </tr>
        </thead>
        <tbody>
          ${logs.map(l => `
            <tr>
              <td class="text-xs">${new Date(l.created_at).toLocaleString('es-CO')}</td>
              <td class="text-sm">${l.user_name}</td>
              <td><span class="badge badge-pending">${l.action}</span></td>
              <td class="text-sm">${l.entity_type} ${l.entity_id || ''}</td>
              <td class="text-xs text-gray">${l.ip_address}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminExportar() {
  return `
    <h1>📥 Exportar Reportes</h1>
    <div class="export-panel">
      <div class="export-filters">
        <div class="form-group">
          <label>Desde</label>
          <input type="date" class="form-control" id="export-from" value="2026-06-01">
        </div>
        <div class="form-group">
          <label>Hasta</label>
          <input type="date" class="form-control" id="export-to" value="2026-06-30">
        </div>
        <div class="form-group">
          <label>Tipo</label>
          <select class="form-control" id="export-type">
            <option value="citas">Citas</option>
            <option value="usuarios">Usuarios</option>
            <option value="auditoria">Auditoría</option>
          </select>
        </div>
        <div class="form-group">
          <label>Formato</label>
          <select class="form-control" id="export-format">
            <option value="csv">CSV</option>
            <option value="pdf">PDF (simulado)</option>
          </select>
        </div>
      </div>
      <button class="btn btn-primary" onclick="exportReport()">📥 Generar Reporte</button>
    </div>
  `;
}

function renderAdminEspecialidades() {
  const doctors = DB.getDoctors();
  const specialties = [...new Set(doctors.map(d => d.specialty))];

  return `
    <h1>🏥 Especialidades</h1>
    <div class="admin-metrics" style="grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));">
      ${specialties.map(s => {
        const count = doctors.filter(d => d.specialty === s).length;
        return `
          <div class="metric-card">
            <div class="metric-value" style="font-size:var(--font-size-xl);">${s}</div>
            <div class="metric-label">${count} médico(s)</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function exportReport() {
  const type = document.getElementById('export-type').value;
  const format = document.getElementById('export-format').value;

  let data;
  if (type === 'citas') {
    data = DB.getAll(DB.APPOINTMENTS_KEY);
  } else if (type === 'usuarios') {
    data = DB.getAllUsers();
  } else {
    data = DB.getAuditLogs();
  }

  if (format === 'csv') {
    const headers = Object.keys(data[0] || {}).join(',');
    const rows = data.map(item => Object.values(item).map(v => `"${v}"`).join(','));
    const csv = [headers, ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `saludya_${type}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Reporte CSV descargado', 'success');
  } else {
    showToast('Reporte PDF generado (simulado)', 'success');
  }

  DB.addAudit(DB.getSession().id, 'reporte_exportado', 'report', null);
}
