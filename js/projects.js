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
    repo: 'https://github.com/lilgeo439-gif/hanni-fashion-clothing',
    demo: null,
    detail: {
      architecture: [
        { name: 'React + Vite', note: { es: 'SPA: catálogo, carrito, checkout y panel de administración', en: 'SPA: catalog, cart, checkout and admin panel' } },
        { name: 'API REST', note: { es: 'ASP.NET Core · 9 controladores · JWT + roles', en: 'ASP.NET Core · 9 controllers · JWT + roles' } },
        { name: 'EF Core', note: { es: 'Acceso a datos y transacciones', en: 'Data access and transactions' } },
        { name: 'SQL Server', note: { es: '8 entidades relacionales', en: '8 relational entities' } }
      ],
      archNote: {
        es: 'Arquitectura desacoplada: el frontend solo conoce la API por HTTP/JSON. Los comprobantes de compra salen por SMTP desde el backend.',
        en: 'Decoupled architecture: the frontend only knows the API over HTTP/JSON. Purchase receipts are sent via SMTP from the backend.'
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
    repo: 'https://github.com/lilgeo439-gif/socialsync',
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
    repo: 'https://github.com/lilgeo439-gif/agenda-maui',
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
  },
  {
    id: 'infra-ad',
    year: '2026',
    image: 'assets/img/projects/infra-ad',
    imageAlt: {
      es: 'Diagrama provisional de red: un servidor central conectado a tres equipos cliente.',
      en: 'Placeholder network diagram: a central server connected to three client machines.'
    },
    title: { es: 'Infraestructura de Red Corporativa', en: 'Corporate Network Infrastructure' },
    role: { es: 'Administrador de servidor · Windows Server 2022', en: 'Server administrator · Windows Server 2022' },
    problem: {
      es: 'Habilitar el trabajo en red y el control de accesos para varios usuarios de una organización.',
      en: 'Enable networked work and access control for several users of an organization.'
    },
    stack: ['Windows Server 2022', 'Active Directory', 'GPO', 'Ubuntu Server', 'VirtualBox'],
    repo: 'https://github.com/lilgeo439-gif/infraestructura-ad',
    demo: null,
    detail: {
      architecture: [
        { name: 'Windows Server 2022', note: { es: 'Controlador de dominio', en: 'Domain controller' } },
        { name: 'AD DS', note: { es: 'Usuarios y equipos', en: 'Users and computers' } },
        { name: 'GPO', note: { es: 'Políticas y restricciones', en: 'Policies and restrictions' } },
        { name: 'Clientes', note: { es: 'Direccionamiento IP', en: 'IP addressing' } }
      ],
      archNote: {
        es: 'Entorno virtualizado con VirtualBox: un servidor administra identidades, políticas y direccionamiento.',
        en: 'Virtualized environment with VirtualBox: one server manages identities, policies and addressing.'
      },
      challenges: [
        { es: 'Configurar AD DS, políticas de grupo y direccionamiento IP para controlar accesos de múltiples usuarios.', en: 'Configure AD DS, group policies and IP addressing to control access for multiple users.' }
      ],
      metrics: [
        { value: 'AD DS', label: { es: 'dominio administrado', en: 'managed domain' } },
        { value: 'GPO', label: { es: 'políticas aplicadas', en: 'policies applied' } }
      ]
    }
  }
];
