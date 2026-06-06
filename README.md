<p align="center">
  <img src="https://img.shields.io/badge/SaludYa-Sistema%20de%20Citas%20M%C3%A9dicas-0097A7?style=for-the-badge&logo=hospital&logoColor=white" alt="SaludYa Badge"/>
</p>

<h1 align="center">🏥 SaludYa</h1>

<p align="center">
  <strong>Sistema Web de Gestión de Citas Médicas</strong><br>
  Maquetado funcional puro frontend — HTML + CSS + JavaScript vanilla
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/localStorage-333333?style=flat-square&logo=databricks&logoColor=white" alt="localStorage"/>
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel"/>
  <img src="https://img.shields.io/badge/SPA-Hash%20Routing-0097A7?style=flat-square" alt="SPA"/>
</p>

---

## 📋 Tabla de Contenidos

- [🎯 Descripción](#-descripción)
- [🖥️ Pantallas](#️-pantallas)
- [🔐 Usuarios de Prueba](#-usuarios-de-prueba)
- [🚀 Demo en Vivo](#-demo-en-vivo)
- [⚙️ Instalación Local](#️-instalación-local)
- [📁 Estructura del Proyecto](#-estructura-del-proyecto)
- [🎨 Design System](#-design-system)
- [🛠️ Tecnologías](#️-tecnologías)
- [📄 Licencia](#-licencia)

---

## 🎯 Descripción

**SaludYa** es un sistema completo de gestión de citas médicas implementado como una **Single Page Application (SPA)** pura frontend. Utiliza `localStorage` para simular la persistencia de datos, lo que permite un despliegue estático sin necesidad de backend.

### ✨ Características principales

| Característica | Detalle |
|---|---|
| 🔄 **SPA con Hash Routing** | Navegación fluida sin recargas |
| 💾 **localStorage como BD** | Persistencia simulada con datos seed |
| 👥 **3 Roles** | Paciente, Médico, Administrador |
| 📅 **Calendario interactivo** | Selección visual de fechas con disponibilidad |
| 📊 **Dashboards** | Métricas en tiempo real por rol |
| 📝 **Auditoría completa** | Registro de todas las acciones |
| 📱 **Responsive** | Adaptado para desktop y tablet |

---

## 🖥️ Pantallas

| # | Pantalla | Ruta | Descripción |
|---|---|---|---|
| 1 | 🔑 **Login** | `#/login` | Autenticación con tabs de rol y credenciales pre-llenadas |
| 2 | 📝 **Registro** | `#/registro` | Formulario de 3 pasos con validación en tiempo real |
| 3 | 🏠 **Dashboard Paciente** | `#/dashboard` | Citas activas, countdown, estadísticas, cancelación |
| 4 | 📅 **Reservar Cita** | `#/reservar` | Calendario, filtros, médicos, slots y confirmación |
| 5 | 🩺 **Panel Médico** | `#/medico` | Agenda diaria, completar/no-show/bloquear slots |
| 6 | ⚙️ **Panel Admin** | `#/admin` | Métricas, gráfico, usuarios, auditoría, exportar CSV |

---

## 🔐 Usuarios de Prueba

> ⚡ Las credenciales se pre-llenan automáticamente al seleccionar un tab de rol en la pantalla de login.

### 👤 Paciente

| Campo | Valor |
|---|---|
| **Email** | `laura.martinez@email.com` |
| **Contraseña** | `SaludYa2026!` |

### 👤 Paciente (alternativo)

| Campo | Valor |
|---|---|
| **Email** | `pedro.ramirez@email.com` |
| **Contraseña** | `SaludYa2026!` |

### 🩺 Médico — Dr. Andrés Rodríguez (Medicina General)

| Campo | Valor |
|---|---|
| **Email** | `dr.rodriguez@saludya.com` |
| **Contraseña** | `MedYa2026!` |

### 🩺 Médico — Dra. Carolina Ospina (Odontología)

| Campo | Valor |
|---|---|
| **Email** | `dra.ospina@saludya.com` |
| **Contraseña** | `MedYa2026!` |

### 🛡️ Administrador

| Campo | Valor |
|---|---|
| **Email** | `admin@saludya.com` |
| **Contraseña** | `AdminYa2026!` |

---

## 🚀 Demo en Vivo

🔗 **[https://salud-ya.vercel.app](https://salud-ya.vercel.app)**

> _Una vez desplegado, el enlace estará activo aquí._

---

## ⚙️ Instalación Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/Sebas00946/SaludYa.git

# 2. Entrar al directorio
cd SaludYa

# 3. Servir localmente (opción A — npx)
npx serve public -l 8000

# 4. Abrir en el navegador
# http://localhost:8000
```

> 💡 **No requiere `npm install`** — es un proyecto 100% estático sin dependencias.

---

## 📁 Estructura del Proyecto

```
SaludYa/
├── 📄 README.md              ← Este archivo
├── 📄 package.json           ← Scripts de desarrollo
├── 📄 vercel.json            ← Configuración de despliegue
│
└── 📂 public/                ← Aplicación (se despliega esta carpeta)
    ├── 📄 index.html         ← Punto de entrada SPA
    │
    ├── 📂 css/
    │   ├── 📄 variables.css  ← Design tokens (colores, tipografía, espaciado)
    │   ├── 📄 reset.css      ← Normalización CSS
    │   ├── 📄 components.css ← Componentes reutilizables (botones, cards, modales)
    │   └── 📂 pages/
    │       ├── 📄 login.css
    │       ├── 📄 dashboard.css
    │       ├── 📄 reservar.css
    │       ├── 📄 medico.css
    │       └── 📄 admin.css
    │
    └── 📂 js/
        ├── 📄 db.js               ← Base de datos simulada (localStorage + seed)
        ├── 📄 app.js              ← Router SPA + inicialización
        ├── 📄 auth.js             ← Login + Registro (S1, S2)
        ├── 📄 dashboard-patient.js ← Dashboard Paciente (S3)
        ├── 📄 booking.js          ← Reservar Cita (S4)
        ├── 📄 dashboard-doctor.js  ← Panel Médico (S5)
        └── 📄 dashboard-admin.js   ← Panel Admin (S6)
```

---

## 🎨 Design System

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#0097A7` | Teal principal — botones, headers, enlaces activos |
| `--color-primary-dark` | `#00796B` | Hover states, sidebar admin |
| `--color-secondary` | `#4DD0E1` | Acentos, fondos claros |
| `--color-success` | `#43A047` | Estados completados, badges verdes |
| `--color-warning` | `#FF8F00` | Alertas, estados pendientes |
| `--color-danger` | `#E53935` | Cancelaciones, errores |
| `--font-family` | `'Segoe UI', system-ui` | Tipografía base |
| `--radius-md` | `12px` | Border radius de cards |
| `--shadow-card` | `0 2px 12px rgba(0,0,0,0.08)` | Elevación de cards |

---

## 🛠️ Tecnologías

| Tecnología | Propósito |
|---|---|
| **HTML5** | Estructura semántica |
| **CSS3** | Estilos con Custom Properties + Grid + Flexbox |
| **JavaScript ES6+** | Lógica de aplicación vanilla (sin frameworks) |
| **localStorage** | Persistencia de datos simulada |
| **Hash Routing** | Navegación SPA sin servidor |
| **Vercel** | Hosting estático gratuito |

---

## 🔄 Flujo de Uso Recomendado

```
1. 🔑 Ingresar como Paciente (laura.martinez@email.com)
2. 🏠 Ver el Dashboard con citas activas
3. 📅 Ir a "Reservar Cita" → seleccionar fecha → elegir médico → confirmar
4. 🔓 Cerrar sesión
5. 🩺 Ingresar como Médico (dr.rodriguez@saludya.com)
6. 📋 Ver la agenda del día → Completar o marcar No-show
7. 🔓 Cerrar sesión
8. 🛡️ Ingresar como Admin (admin@saludya.com)
9. 📊 Ver métricas → Auditoría → Exportar CSV
```

---

## 🔄 Resetear Datos

Si deseas volver al estado inicial de la aplicación, abre la consola del navegador (`F12`) y ejecuta:

```javascript
DB.reset();
location.reload();
```

---

## 📄 Licencia

Este proyecto es de uso académico y demostrativo.

---

<p align="center">
  <sub>Desarrollado con ❤️ para <strong>SaludYa</strong> — 2026</sub>
</p>
