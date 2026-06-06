/* SaludYa — Router SPA & Main Application */

const App = {
  currentRoute: '',

  routes: {
    '#/login': { render: 'renderLogin', public: true },
    '#/registro': { render: 'renderRegistro', public: true },
    '#/dashboard': { render: 'renderDashboard', role: 'paciente' },
    '#/reservar': { render: 'renderReservar', role: 'paciente' },
    '#/medico': { render: 'renderMedico', role: 'medico' },
    '#/admin': { render: 'renderAdmin', role: 'administrador' }
  },

  init() {
    window.addEventListener('hashchange', () => this.navigate());
    this.navigate();
  },

  navigate() {
    const hash = window.location.hash || '#/login';
    const route = this.routes[hash];

    if (!route) {
      window.location.hash = '#/login';
      return;
    }

    const session = DB.getSession();

    // Public route
    if (route.public) {
      if (session) {
        // Already logged in, redirect to dashboard
        this.redirectByRole(session.role);
        return;
      }
      window[route.render]();
      return;
    }

    // Protected route
    if (!session) {
      window.location.hash = '#/login';
      return;
    }

    if (route.role && session.role !== route.role) {
      this.redirectByRole(session.role);
      return;
    }

    this.currentRoute = hash;
    window[route.render]();
  },

  redirectByRole(role) {
    switch (role) {
      case 'paciente': window.location.hash = '#/dashboard'; break;
      case 'medico': window.location.hash = '#/medico'; break;
      case 'administrador': window.location.hash = '#/admin'; break;
      default: window.location.hash = '#/login';
    }
  }
};

// Toast notification
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Utility: format date
function formatDate(dateStr) {
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-CO', options);
}

function formatDateShort(dateStr) {
  const options = { day: 'numeric', month: 'short', year: 'numeric' };
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-CO', options);
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 18) return 'Buenas tardes';
  return 'Buenas noches';
}

function getStatusBadge(status) {
  const map = {
    'confirmada': 'badge-confirmed',
    'pendiente': 'badge-pending',
    'completada': 'badge-completed',
    'cancelada': 'badge-cancelled',
    'noshow': 'badge-noshow'
  };
  return `<span class="badge ${map[status] || ''}">${status}</span>`;
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

// Start app
document.addEventListener('DOMContentLoaded', () => App.init());
