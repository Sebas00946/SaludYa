/* SaludYa — Login & Registro */

function renderLogin() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="login-container">
      <!-- Panel Izquierdo -->
      <div class="login-left">
        <div class="login-logo">
          <div class="login-logo-icon">🏥</div>
          <h1>SaludYa</h1>
        </div>
        <p class="subtitle">Sistema Web de Gestión de Citas Médicas</p>
        <div class="divider"></div>

        <div class="benefits-list">
          <div class="benefit-item">
            <span class="icon">✅</span>
            <span>Agenda citas en menos de 3 minutos</span>
          </div>
          <div class="benefit-item">
            <span class="icon">🔔</span>
            <span>Confirmación automática por correo</span>
          </div>
          <div class="benefit-item">
            <span class="icon">📅</span>
            <span>Calendario disponible 24/7</span>
          </div>
          <div class="benefit-item">
            <span class="icon">👨‍⚕️</span>
            <span>Panel clínico para médicos</span>
          </div>
        </div>

        <div class="testimonial">
          <p>"Ya no tengo que llamar media hora para conseguir turno. Lo agendo desde el celular en 2 minutos."</p>
          <span class="author">— Laura M., Paciente · Neiva, Huila</span>
        </div>
      </div>

      <!-- Panel Derecho -->
      <div class="login-right">
        <div class="login-form-container">
          <p class="brand">SaludYa</p>
          <h2>Bienvenido de nuevo</h2>
          <p class="form-subtitle">Inicia sesión para gestionar tus citas médicas</p>

          <div class="tabs" id="role-tabs">
            <button class="tab active" data-role="paciente">👤 Paciente</button>
            <button class="tab" data-role="medico">🩺 Médico</button>
            <button class="tab" data-role="admin">⚙️ Admin</button>
          </div>

          <form class="login-form" id="login-form">
            <div class="form-group">
              <label>Correo Electrónico</label>
              <div class="input-icon-wrapper">
                <span class="icon-left">📧</span>
                <input type="email" class="form-control" id="login-email" placeholder="tu@correo.com" required>
              </div>
            </div>

            <div class="form-group">
              <label>Contraseña</label>
              <div class="input-icon-wrapper">
                <span class="icon-left">🔒</span>
                <input type="password" class="form-control" id="login-password" placeholder="••••••••" required>
                <span class="icon-right password-toggle" id="toggle-password">👁️</span>
              </div>
            </div>

            <a href="#" class="forgot-link">¿Olvidaste tu contraseña?</a>

            <button type="submit" class="btn btn-primary btn-block">Iniciar sesión</button>

            <div class="form-separator"><span>○</span></div>

            <p class="register-link">¿No tienes cuenta? <a href="#/registro">Regístrate aquí →</a></p>

            <div class="security-badge">
              <span class="dot"></span>
              <span>Conexión segura HTTPS · TLS 1.3 · JWT · Ley 1581 de 2012</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  // Tab switching
  const tabs = document.querySelectorAll('#role-tabs .tab');
  const emailInput = document.getElementById('login-email');

  const prefills = {
    paciente: 'laura.martinez@email.com',
    medico: 'dr.rodriguez@saludya.com',
    admin: 'admin@saludya.com'
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      emailInput.value = prefills[tab.dataset.role] || '';
    });
  });

  // Password toggle
  document.getElementById('toggle-password').addEventListener('click', () => {
    const input = document.getElementById('login-password');
    const icon = document.getElementById('toggle-password');
    if (input.type === 'password') {
      input.type = 'text';
      icon.textContent = '🙈';
    } else {
      input.type = 'password';
      icon.textContent = '👁️';
    }
  });

  // Form submit
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const result = DB.login(email, password);
    if (result.success) {
      showToast(`¡Bienvenido, ${result.user.name}!`, 'success');
      setTimeout(() => App.redirectByRole(result.user.role), 500);
    } else {
      showToast('Credenciales inválidas', 'error');
    }
  });

  // Set default email
  emailInput.value = prefills.paciente;
}

function renderRegistro() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="registro-container">
      <div class="registro-card">
        <div style="text-align:center; margin-bottom:24px;">
          <h2 style="color: var(--teal);">🏥 SaludYa</h2>
          <p class="text-gray text-sm">Crear cuenta nueva</p>
        </div>

        <div class="registro-progress" id="progress-bar">
          <div class="step active" data-step="1">
            <span class="step-circle">1</span>
            <span class="text-sm">Datos</span>
          </div>
          <div class="step-line"></div>
          <div class="step" data-step="2">
            <span class="step-circle">2</span>
            <span class="text-sm">Contacto</span>
          </div>
          <div class="step-line"></div>
          <div class="step" data-step="3">
            <span class="step-circle">3</span>
            <span class="text-sm">Seguridad</span>
          </div>
        </div>

        <!-- Step 1 -->
        <div class="registro-step active" id="step-1">
          <h3 style="margin-bottom:16px;">Datos Personales</h3>
          <div class="form-group">
            <label>Nombre Completo</label>
            <input type="text" class="form-control" id="reg-name" placeholder="Ej: Laura" required>
          </div>
          <div class="form-group">
            <label>Apellido</label>
            <input type="text" class="form-control" id="reg-lastname" placeholder="Ej: Martínez" required>
          </div>
          <div class="form-group">
            <label>Correo Electrónico</label>
            <input type="email" class="form-control" id="reg-email" placeholder="tu@correo.com" required>
            <small id="email-status" class="text-xs"></small>
          </div>
          <div class="form-group">
            <label>Documento de Identidad</label>
            <input type="text" class="form-control" id="reg-document" placeholder="Ej: 1075000001" required>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="registro-step" id="step-2">
          <h3 style="margin-bottom:16px;">Información de Contacto</h3>
          <div class="form-group">
            <label>Teléfono</label>
            <input type="tel" class="form-control" id="reg-phone" placeholder="Ej: 3001234567" required>
          </div>
          <div class="form-group">
            <label>Dirección (Opcional)</label>
            <input type="text" class="form-control" id="reg-address" placeholder="Ej: Calle 10 #5-30, Neiva">
          </div>
        </div>

        <!-- Step 3 -->
        <div class="registro-step" id="step-3">
          <h3 style="margin-bottom:16px;">Seguridad</h3>
          <div class="form-group">
            <label>Contraseña</label>
            <input type="password" class="form-control" id="reg-password" placeholder="Mínimo 8 caracteres">
            <div class="password-strength" id="pwd-strength">
              <div class="segment"></div>
              <div class="segment"></div>
              <div class="segment"></div>
              <div class="segment"></div>
            </div>
          </div>
          <div class="form-group">
            <label>Confirmar Contraseña</label>
            <input type="password" class="form-control" id="reg-password-confirm" placeholder="Repite tu contraseña">
          </div>
          <div class="form-group" style="display:flex; align-items:center; gap:8px;">
            <input type="checkbox" id="reg-terms" style="width:18px; height:18px;">
            <label for="reg-terms" style="margin:0; text-transform:none; font-size:var(--font-size-sm); color:var(--charcoal);">
              Acepto los <a href="#" style="color:var(--teal);">Términos y Condiciones</a> y la Ley 1581 de 2012
            </label>
          </div>
        </div>

        <div class="registro-nav">
          <button class="btn btn-ghost" id="btn-prev" style="display:none;">← Atrás</button>
          <button class="btn btn-primary" id="btn-next">Continuar →</button>
        </div>

        <p class="text-center mt-2 text-sm text-gray">
          ¿Ya tienes cuenta? <a href="#/login" style="color:var(--teal); font-weight:600;">Inicia sesión</a>
        </p>
      </div>
    </div>
  `;

  let currentStep = 1;
  const totalSteps = 3;

  const updateStep = () => {
    document.querySelectorAll('.registro-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step-${currentStep}`).classList.add('active');

    document.querySelectorAll('.registro-progress .step').forEach((s, i) => {
      s.classList.remove('active', 'completed');
      if (i + 1 < currentStep) s.classList.add('completed');
      if (i + 1 === currentStep) s.classList.add('active');
    });

    document.getElementById('btn-prev').style.display = currentStep === 1 ? 'none' : 'inline-flex';
    document.getElementById('btn-next').textContent = currentStep === totalSteps ? '✓ Crear Cuenta' : 'Continuar →';
  };

  document.getElementById('btn-next').addEventListener('click', () => {
    if (currentStep < totalSteps) {
      currentStep++;
      updateStep();
    } else {
      // Submit registration
      const name = document.getElementById('reg-name').value + ' ' + document.getElementById('reg-lastname').value;
      const email = document.getElementById('reg-email').value;
      const password = document.getElementById('reg-password').value;
      const phone = document.getElementById('reg-phone').value;
      const document_id = document.getElementById('reg-document').value;

      if (!document.getElementById('reg-terms').checked) {
        showToast('Debes aceptar los Términos y Condiciones', 'error');
        return;
      }

      const result = DB.register({ name, email, password, phone, document_id });
      if (result.success) {
        showToast('¡Cuenta creada exitosamente!', 'success');
        setTimeout(() => { window.location.hash = '#/login'; }, 1500);
      } else {
        showToast(result.message, 'error');
      }
    }
  });

  document.getElementById('btn-prev').addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      updateStep();
    }
  });

  // Email validation
  document.getElementById('reg-email').addEventListener('blur', (e) => {
    const users = DB.getAll(DB.USERS_KEY);
    const exists = users.find(u => u.email === e.target.value);
    const status = document.getElementById('email-status');
    if (exists) {
      status.textContent = '✗ Este email ya está registrado';
      status.style.color = 'var(--danger)';
    } else if (e.target.value) {
      status.textContent = '✓ Email disponible';
      status.style.color = 'var(--success)';
    }
  });

  // Password strength
  document.getElementById('reg-password').addEventListener('input', (e) => {
    const val = e.target.value;
    let level = 0;
    if (val.length >= 4) level = 1;
    if (val.length >= 6 && /[A-Z]/.test(val)) level = 2;
    if (val.length >= 8 && /[0-9]/.test(val)) level = 3;
    if (val.length >= 8 && /[!@#$%^&*]/.test(val) && /[A-Z]/.test(val) && /[0-9]/.test(val)) level = 4;

    const bar = document.getElementById('pwd-strength');
    bar.className = `password-strength level-${level}`;
  });
}
