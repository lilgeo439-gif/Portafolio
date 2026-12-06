/* ==========================================================================
   projects.js · Datos del catálogo (única fuente de verdad, ES/EN)
   Para agregar un proyecto: añade un objeto a Portfolio.projects.
   Los enlaces con "TU-USUARIO" o repos aún no creados deben actualizarse.
   ========================================================================== */
window.Portfolio = window.Portfolio || {};

window.Portfolio.projects = [
  {
    id: 'hanni-fashion',
    year: '2026',
    image: 'assets/img/projects/hanni-fashion',
    imageAlt: {
      es: 'Capturas reales de Hanni Fashion Clothing: portada de la tienda, catálogo de prendas, panel de administración con gráficas y módulo de tickets.',
      en: 'Real screenshots of Hanni Fashion Clothing: storefront, product catalog, admin dashboard with charts and tickets module.'
    },
    title: 'Hanni Fashion Clothing',
    role: { es: 'Full Stack · POS y tienda web', en: 'Full Stack · POS and web store' },
    problem: {
      es: 'Una boutique necesitaba vender en línea y en mostrador, controlar inventario y generar reportes sin hojas de cálculo sueltas.',
      en: 'A boutique needed to sell online and at the counter, control inventory and produce reports without scattered spreadsheets.'
    },
    stack: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'React', 'Vite', 'JWT', 'BCrypt', 'SMTP'],
    repo: 'https://github.com/lilgeo439-gif/BoutiqueProyect',
    demo: null,
    detail: {
      architecture: [
        { name: 'React + Vite', note: { es: 'SPA: catálogo, carrito, checkout y panel de administración', en: 'SPA: catalog, cart, checkout and admin panel' } },
        { name: 'API REST', note: { es: 'ASP.NET Core · 9 controladores · JWT + roles', en: 'ASP.NET Core · 9 controllers · JWT + roles' } },
        { name: 'EF Core', note: { es: 'Acceso a datos y transacciones', en: 'Data access and transactions' } },
        { name: 'SQL Server', note: { es: '8 entidades relacionales', en: '8 relational entities' } }
      ],
      archNote: {
        es: 'Arquitectura desacoplada cliente-servidor: el frontend solo conoce la API por HTTP/JSON, con soporte en red local (LAN) para ventas desde dispositivos móviles. Los comprobantes salen por SMTP desde el backend.',
        en: 'Decoupled client-server architecture: the frontend only knows the API over HTTP/JSON, with local network (LAN) support for sales from mobile devices. Receipts are sent via SMTP from the backend.'
      },
      challenges: [
        {
          es: 'Seguridad real: autenticación con JWT, contraseñas con hash BCrypt y rutas protegidas por rol (administrador / cliente).',
          en: 'Real security: JWT authentication, BCrypt password hashes and role-protected routes (admin / customer).'
        },
        {
          es: 'Integridad en ventas: cada compra y sus detalles se guardan en una transacción SQL para no dejar ventas a medias.',
          en: 'Sales integrity: each purchase and its line items are stored in a SQL transaction so no sale is left half-written.'
        },
        {
          es: 'Reporte por fechas: una consulta LINQ con LeftJoin y concatenación no se traducía a SQL en EF Core. Se resolvió proyectando los campos en SQL y armando el texto en memoria.',
          en: 'Date-range report: a LINQ query with a LeftJoin and string concatenation failed to translate to SQL in EF Core. Fixed by projecting fields in SQL and building the text in memory.'
        },
        {
          es: 'Alcance: al detectar que faltaba el módulo de proveedores en la interfaz de datos, asumí la responsabilidad y lo entregué el mismo día, a tiempo.',
          en: 'Scope: when the suppliers module was missing from the data interface, I took ownership and delivered it the same day, on time.'
        }
      ],
      metrics: [
        { value: '31', label: { es: 'endpoints REST', en: 'REST endpoints' } },
        { value: '9', label: { es: 'controladores', en: 'controllers' } },
        { value: '8', label: { es: 'entidades en SQL Server', en: 'SQL Server entities' } },
        { value: '3', label: { es: 'CRUD completos + gráficas de inventario', en: 'full CRUDs + inventory charts' } }
      ]
    }
  },
  {
    id: 'tanks',
    year: '2026',
    image: 'assets/img/projects/tanks',
    imageAlt: {
      es: 'Captura real de TANKS! Multijugador en producción (Cloudflare Workers): arena 2D con bloques, marcador y conexión WebSocket activa.',
      en: 'Real screenshot of TANKS! Multiplayer live on Cloudflare Workers: 2D arena with blocks, scoreboard and active WebSocket connection.'
    },
    title: { es: 'TANKS! Multijugador en Red', en: 'TANKS! Networked Multiplayer' },
    role: { es: 'Desarrollador · Juego en tiempo real', en: 'Developer · Real-time game' },
    problem: {
      es: 'Convertir un prototipo web de un solo jugador en un juego donde varias personas, desde navegadores distintos, comparten la misma partida.',
      en: 'Turn a single-player web prototype into a game where several people, from different browsers, share the same match.'
    },
    stack: ['JavaScript', 'Node.js', 'WebSockets', 'Cloudflare Workers', 'Durable Objects', 'HTML5'],
    repo: 'https://github.com/lilgeo439-gif/TANKS',
    demo: 'https://tanks.lilgeo439.workers.dev',
    detail: {
      architecture: [
        { name: { es: 'Clientes (navegador)', en: 'Clients (browser)' }, note: { es: 'Envían acciones: mover, girar, apuntar y disparar', en: 'Send actions: move, turn, aim and shoot' } },
        { name: 'WebSocket /ws', note: { es: 'Salas independientes identificadas por código', en: 'Independent rooms identified by a code' } },
        { name: { es: 'Servidor Node.js o Cloudflare Worker', en: 'Node.js server or Cloudflare Worker' }, note: { es: 'HTTP estático + relé de mensajes (Durable Object RoomHub)', en: 'Static HTTP + message relay (RoomHub Durable Object)' } },
        { name: { es: 'Host autoritativo', en: 'Authoritative host' }, note: { es: 'Simula física, bloques y rondas; difunde el estado a todos', en: 'Simulates physics, blocks and rounds; broadcasts state to everyone' } }
      ],
      archNote: {
        es: 'Topología en estrella con host autoritativo: solo el anfitrión simula; los clientes mandan entradas y reciben el estado de la partida.',
        en: 'Star topology with an authoritative host: only the host simulates; clients send inputs and receive the match state.'
      },
      challenges: [
        {
          es: 'Bug en la base: una constante inexistente (TURN_RESPONSE) producía NaN en la posición del tanque desde el primer tick. Se definió la constante y se validó la entrada angular.',
          en: 'Bug in the base code: a missing constant (TURN_RESPONSE) produced NaN in the tank position from the first tick. The constant was defined and angular input is now validated.'
        },
        {
          es: 'Consistencia entre jugadores: un disparo aparece una sola vez aunque se retransmita el mismo mensaje, y quien entra a media partida recibe el mapa vigente con los bloques ya rotos.',
          en: 'Consistency across players: a shot appears only once even if the same message is retransmitted, and late joiners receive the current map with already-destroyed blocks.'
        },
        {
          es: 'Salas aisladas: dos salas no se interfieren, un segundo anfitrión recibe HOST_EXISTS y, si el anfitrión sale, los clientes reciben aviso y regresan al menú.',
          en: 'Isolated rooms: rooms never interfere, a second host gets HOST_EXISTS and, if the host leaves, clients are notified and return to the menu.'
        },
        {
          es: 'Servidor WebSocket (RFC 6455) escrito solo con módulos nativos de Node.js, sin instalar paquetes.',
          en: 'WebSocket server (RFC 6455) written with only native Node.js modules, no packages installed.'
        }
      ],
      metrics: [
        { value: '6/6', label: { es: 'escenarios multijugador aprobados (npm test)', en: 'multiplayer scenarios passing (npm test)' } },
        { value: '0', label: { es: 'dependencias externas en el servidor', en: 'external server dependencies' } },
        { value: '4', label: { es: 'formas de acceso: misma PC, LAN, Cloudflare Tunnel y Workers', en: 'ways to play: same PC, LAN, Cloudflare Tunnel and Workers' } }
      ]
    }
  },
  {
    id: 'socialsync',
    year: '2026',
    image: 'assets/img/projects/socialsync',
    imageAlt: {
      es: 'Capturas reales de SocialSync (SGAI): panel de control, solicitudes de servicio social, registro de horas y administración.',
      en: 'Real screenshots of SocialSync (SGAI): dashboard, social service requests, hours tracking and admin panel.'
    },
    title: 'SocialSync (SGAI)',
    role: { es: 'Desarrollador · Plataforma de servicio social', en: 'Developer · Social service platform' },
    problem: {
      es: 'Digitalizar las solicitudes de servicio social, el registro de horas trabajadas y la validación de expedientes sin depender de formatos en papel.',
      en: 'Digitize social service applications, worked-hours logging and admin approval workflows without relying on paper forms.'
    },
    stack: ['PHP 8', 'PDO', 'SQLite', 'Tailwind CSS', 'Fetch API', 'JSON', 'CSRF / XSS'],
    repo: null,
    demo: null,
    detail: {
      architecture: [
        { name: { es: 'Interfaz (Tailwind CSS + Fetch)', en: 'UI (Tailwind CSS + Fetch)' }, note: { es: 'Dashboard, solicitudes, asistencias y panel admin', en: 'Dashboard, requests, attendance log and admin panel' } },
        { name: { es: 'Backend PHP 8 + API JSON', en: 'PHP 8 Backend + JSON API' }, note: { es: 'Sesiones por rol (admin / estudiante) y endpoint asíncrono api_asistencia.php', en: 'Role-based sessions (admin / student) and async endpoint api_asistencia.php' } },
        { name: 'PDO + Seguridad', note: { es: 'Consultas preparadas, password_hash, tokens CSRF y sanitización XSS', en: 'Prepared statements, password_hash, CSRF tokens and XSS sanitization' } },
        { name: 'SQLite', note: { es: '3 tablas relacionales: users, service_requests y attendances', en: '3 relational tables: users, service_requests and attendances' } }
      ],
      archNote: {
        es: 'Aplicación web en PHP 8 con base de datos SQLite autoconfigurable, control de acceso por roles y registro asíncrono de jornadas vía Fetch + JSON.',
        en: 'PHP 8 web application with self-initializing SQLite database, role-based access control and asynchronous attendance logging via Fetch + JSON.'
      },
      challenges: [
        {
          es: 'Registro asíncrono de horas: api_asistencia.php valida rango de horas (1–12 h), inserta en SQLite vía PDO y devuelve el total acumulado en JSON sin recargar la página.',
          en: 'Async hours logging: api_asistencia.php validates hour ranges (1–12 h), writes to SQLite via PDO and returns the updated total in JSON without page reloads.'
        },
        {
          es: 'Seguridad desde la base: generación y verificación de tokens CSRF (hash_equals), sanitización contra XSS y contraseñas cifradas con password_hash.',
          en: 'Built-in security: CSRF token generation and verification (hash_equals), XSS input sanitization and password_hash authentication.'
        },
        {
          es: 'Flujo de validación por rol: los estudiantes envían solicitudes y registran asistencias, mientras el rol admin aprueba o rechaza solicitudes desde admin_solicitudes.php.',
          en: 'Role-based approval workflow: students submit requests and log hours, while admins approve or reject requests in admin_solicitudes.php.'
        }
      ],
      metrics: [
        { value: '3', label: { es: 'tablas relacionales en SQLite', en: 'relational SQLite tables' } },
        { value: '2', label: { es: 'roles (estudiante y admin)', en: 'roles (student and admin)' } },
        { value: '6', label: { es: 'módulos y endpoints PHP', en: 'PHP modules and endpoints' } }
      ]
    }
  },
  {
    id: 'agenda-maui',
    year: '2026',
    image: 'assets/img/projects/agenda-maui',
    imageAlt: {
      es: 'Capturas reales de Agenda Móvil en Android: menú principal, registro de contacto con fotografía y lista de contactos.',
      en: 'Real screenshots of the Mobile Agenda app on Android: main menu, contact form with photo capture and contact list.'
    },
    title: { es: 'Agenda Móvil Multiplataforma', en: 'Cross-platform Mobile Agenda' },
    role: { es: 'Desarrollador · App móvil .NET MAUI + API REST', en: 'Developer · .NET MAUI mobile app + REST API' },
    problem: {
      es: 'Consultar y registrar contactos desde una app móvil multiplataforma conectada a una API segura con autenticación por token y respaldo local.',
      en: 'Look up and register contacts from a cross-platform mobile app connected to a secure token-authenticated API with local storage.'
    },
    stack: ['C#', '.NET MAUI', 'ASP.NET Core', 'EF Core', 'MariaDB', 'SQLite', 'Bearer Auth', 'Swagger'],
    repo: null,
    demo: null,
    detail: {
      architecture: [
        { name: { es: 'App .NET MAUI (XAML + C#)', en: '.NET MAUI App (XAML + C#)' }, note: { es: 'Login, agenda de contactos y almacenamiento de token en SecureStorage', en: 'Login, contacts agenda and token storage in SecureStorage' } },
        { name: 'AuthTokenHandler', note: { es: 'DelegatingHandler que inyecta Authorization: Bearer en cada petición HTTP', en: 'DelegatingHandler injecting Authorization: Bearer on every HTTP request' } },
        { name: { es: 'API REST ASP.NET Core', en: 'ASP.NET Core REST API' }, note: { es: 'AuthController, ContactosController, Rate Limiter y Swagger', en: 'AuthController, ContactosController, Rate Limiter and Swagger' } },
        { name: 'EF Core + MariaDB / SQLite', note: { es: 'Migraciones en MariaDB (AppUser, AuthSession, Contact) y datos locales SQLite', en: 'MariaDB migrations (AppUser, AuthSession, Contact) and local SQLite data' } }
      ],
      archNote: {
        es: 'Solución cliente-servidor en .NET: app móvil multiplataforma comunicada por HTTP con API REST en ASP.NET Core y migraciones EF Core.',
        en: 'Client-server .NET solution: cross-platform mobile app communicating over HTTP with an ASP.NET Core REST API and EF Core migrations.'
      },
      challenges: [
        {
          es: 'Autenticación móvil segura: AuthTokenHandler recupera el token desde SecureStorage.Default y lo adjunta automáticamente en cada llamada protegida.',
          en: 'Secure mobile auth: AuthTokenHandler reads the token from SecureStorage.Default and attaches it automatically to protected calls.'
        },
        {
          es: 'Protección de endpoints: Rate Limiting de ventana fija (10 peticiones/minuto por IP) en autenticación y validación de sesión en ContactosController.',
          en: 'Endpoint protection: fixed-window Rate Limiting (10 req/min per IP) on auth endpoints and session validation in ContactosController.'
        },
        {
          es: 'Migración de SQL Server a MariaDB con EF Core y conexión desde emulador Android (10.0.2.2:5000) con botón de diagnóstico de base de datos.',
          en: 'Migrated EF Core schema from SQL Server to MariaDB and wired Android emulator connectivity (10.0.2.2:5000) with a built-in DB health check.'
        }
      ],
      metrics: [
        { value: '2', label: { es: 'proyectos .NET (App MAUI + API)', en: '.NET projects (MAUI App + API)' } },
        { value: '10/min', label: { es: 'límite anti-fuerza bruta en auth', en: 'rate limit on auth endpoints' } },
        { value: '2', label: { es: 'motores: MariaDB + SQLite local', en: 'engines: MariaDB + local SQLite' } }
      ]
    }
  }
];
