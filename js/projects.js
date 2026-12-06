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
      es: 'Captura provisional de Hanni Fashion Clothing: catálogo de productos con tarjetas y precios.',
      en: 'Placeholder screenshot of Hanni Fashion Clothing: product catalog with cards and prices.'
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
      es: 'Captura provisional de TANKS!: arena con bloques y varios tanques de distintos jugadores.',
      en: 'Placeholder screenshot of TANKS!: arena with blocks and several tanks from different players.'
    },
    title: { es: 'TANKS! Multijugador en Red', en: 'TANKS! Networked Multiplayer' },
    role: { es: 'Desarrollador · Juego en tiempo real', en: 'Developer · Real-time game' },
    problem: {
      es: 'Convertir un prototipo web de un solo jugador en un juego donde varias personas, desde navegadores distintos, comparten la misma partida.',
      en: 'Turn a single-player web prototype into a game where several people, from different browsers, share the same match.'
    },
    stack: ['JavaScript', 'Node.js', 'WebSockets', 'Cloudflare Workers', 'Durable Objects', 'HTML5'],
    repo: 'https://github.com/lilgeo439-gif/TANKS',
    demo: null,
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
      es: 'Captura provisional de SocialSync: tablero con gráficas y tabla de registros.',
      en: 'Placeholder screenshot of SocialSync: dashboard with charts and a records table.'
    },
    title: 'SocialSync (SGAI)',
    role: { es: 'Desarrollador · Sistema web institucional', en: 'Developer · Institutional web system' },
    problem: {
      es: 'El servicio social del ITESI necesitaba gestionar exámenes y dar seguimiento a los registros desde un solo sistema.',
      en: 'ITESI social service needed to manage exams and track records from a single system.'
    },
    stack: ['PHP 8', 'MVC', 'MySQL', 'PDO', 'Bootstrap 5', 'AJAX'],
    repo: null,
    demo: null,
    detail: {
      architecture: [
        { name: 'Vistas', note: { es: 'HTML + Bootstrap 5 + AJAX', en: 'HTML + Bootstrap 5 + AJAX' } },
        { name: 'Controladores', note: { es: 'Patrón MVC en PHP 8', en: 'MVC pattern in PHP 8' } },
        { name: 'Modelos (PDO)', note: { es: 'Consultas preparadas', en: 'Prepared statements' } },
        { name: 'MySQL', note: { es: 'Registros y exámenes', en: 'Records and exams' } }
      ],
      archNote: {
        es: 'Separación en capas con el patrón MVC; el acceso a datos pasa siempre por PDO.',
        en: 'Layered with the MVC pattern; data access always goes through PDO.'
      },
      challenges: [
        { es: 'Conexión segura a la base de datos con PDO y consultas preparadas.', en: 'Secure database connection with PDO and prepared statements.' },
        { es: 'Tableros con gráficas para el seguimiento de registros.', en: 'Dashboards with charts to track records.' }
      ],
      metrics: [
        { value: 'MVC', label: { es: 'arquitectura en capas', en: 'layered architecture' } },
        { value: 'PDO', label: { es: 'acceso a datos seguro', en: 'secure data access' } }
      ]
    }
  },
  {
    id: 'agenda-maui',
    year: '2026',
    image: 'assets/img/projects/agenda-maui',
    imageAlt: {
      es: 'Captura provisional de la Agenda Móvil: lista de contactos en dos pantallas de teléfono.',
      en: 'Placeholder screenshot of the Mobile Agenda: contact list on two phone screens.'
    },
    title: { es: 'Agenda Móvil Multiplataforma', en: 'Cross-platform Mobile Agenda' },
    role: { es: 'Desarrollador · App móvil', en: 'Developer · Mobile app' },
    problem: {
      es: 'Guardar y consultar contactos desde el teléfono, sin depender de internet.',
      en: 'Store and look up contacts from the phone, without depending on the internet.'
    },
    stack: ['C#', '.NET MAUI', 'SQLite'],
    repo: null,
    demo: null,
    detail: {
      architecture: [
        { name: 'XAML / MAUI', note: { es: 'Interfaz multiplataforma', en: 'Cross-platform UI' } },
        { name: 'C#', note: { es: 'Lógica de la aplicación', en: 'Application logic' } },
        { name: 'SQLite', note: { es: 'Almacenamiento local', en: 'Local storage' } }
      ],
      archNote: {
        es: 'Aplicación de inicio a fin con almacenamiento local: los datos viven en el dispositivo.',
        en: 'End-to-end app with local storage: data lives on the device.'
      },
      challenges: [
        { es: 'Primera app móvil completa con .NET MAUI y persistencia local en SQLite.', en: 'First complete mobile app with .NET MAUI and local SQLite persistence.' }
      ],
      metrics: [
        { value: '1', label: { es: 'código base, varias plataformas', en: 'codebase, multiple platforms' } }
      ]
    }
  }
];
