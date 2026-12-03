export const NAV_LINKS = [
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'Flujo', href: '#flujo' },
  { label: 'Demostración', href: '#demostracion' },
  { label: 'Planes', href: '#planes' },
  { label: 'FAQ', href: '#faq' }
];

export const ECOSYSTEM = [
  'Claude',
  'ChatGPT',
  'Cursor',
  'Windsurf',
  'VS Code',
  'Smithery',
  'Glama'
];

export const FEATURES = [
  {
    icon: 'terminal',
    title: 'Terminal con control real',
    text: 'Ejecuta comandos, transmite la salida en vivo y administra procesos de larga duración con paginación de resultados.'
  },
  {
    icon: 'files',
    title: 'Archivos sin fragmentos',
    text: 'Lee archivos completos, explora directorios de forma recursiva y busca con ripgrep en todo tu disco.'
  },
  {
    icon: 'document',
    title: 'Excel, PDF y DOCX',
    text: 'Crea, lee y edita documentos de oficina de forma nativa, sin herramientas externas ni conversores.'
  },
  {
    icon: 'bolt',
    title: 'Código en memoria',
    text: 'Ejecuta Python, Node.js y R al instante, sin guardar archivos temporales ni ensuciar tu proyecto.'
  },
  {
    icon: 'plug',
    title: 'Procesos interactivos',
    text: 'Conecta a sesiones SSH, bases de datos y servidores de desarrollo mientras siguen corriendo.'
  },
  {
    icon: 'shield',
    title: 'Auditoría local',
    text: 'Cada llamada queda registrada en tu equipo, con límites de tamaño, rotación y listas de comandos bloqueados.'
  }
];

export const WORKFLOW = [
  {
    step: '01',
    title: 'Instala',
    text: 'Un solo comando con npx. Sin dependencias globales ni configuración manual.'
  },
  {
    step: '02',
    title: 'Conecta',
    text: 'Se registra como servidor MCP en Claude Desktop, ChatGPT o tu editor favorito.'
  },
  {
    step: '03',
    title: 'Manda',
    text: 'Pide en lenguaje natural. La IA ejecuta sobre tu máquina y te devuelve el resultado.'
  }
];

export const DEMO_TABS = [
  {
    id: 'terminal',
    label: 'Terminal',
    caption: 'Comandos reales, salida en vivo',
    lines: [
      { type: 'prompt', text: 'start_process npm run dev' },
      { type: 'out', text: '▲ vite v6.0.7  ready in 312 ms' },
      { type: 'out', text: '➜  Local:   http://localhost:3000/' },
      { type: 'muted', text: '… 3 procesos activos · sesión #a41f' },
      { type: 'prompt', text: 'read_process_output a41f' },
      { type: 'ok', text: '✓ streaming · 1 284 líneas · 0 errores' }
    ]
  },
  {
    id: 'archivos',
    label: 'Edición',
    caption: 'Ediciones quirúrgicas, sin reescribir',
    lines: [
      { type: 'prompt', text: 'search_files "createSession" src/' },
      { type: 'out', text: 'src/auth/session.ts:42' },
      { type: 'prompt', text: 'edit_block src/auth/session.ts' },
      { type: 'diff', text: '- const ttl = 60 * 60' },
      { type: 'diffAdd', text: '+ const ttl = 60 * 60 * 24' },
      { type: 'ok', text: '✓ 1 reemplazo · archivo íntegro' }
    ]
  },
  {
    id: 'datos',
    label: 'Datos',
    caption: 'Análisis directo sobre tus archivos',
    lines: [
      { type: 'prompt', text: 'read_file ventas-2026.xlsx' },
      { type: 'out', text: 'Hoja «Q4» · 4 812 filas · 11 columnas' },
      { type: 'prompt', text: 'start_process python3 - <<EOF' },
      { type: 'out', text: 'df.groupby("region").revenue.sum()' },
      { type: 'ok', text: '✓ informe.pdf generado · 18 páginas' }
    ]
  }
];

export const STATS = [
  { value: '24', label: 'herramientas nativas' },
  { value: '3', label: 'sistemas operativos' },
  { value: '0', label: 'tokens de API extra' },
  { value: '100%', label: 'ejecución local' }
];

export const TESTIMONIALS = [
  {
    quote:
      'Reemplazó a Cursor y Windsurf en mi flujo diario. Ahora escribo código con Claude y no gasto en tokens de API.',
    author: 'Desarrollador de producto',
    source: 'Comunidad en YouTube'
  },
  {
    quote:
      'Comparé dos versiones de un proyecto Flutter y resolví errores críticos en horas, no en días.',
    author: 'Desarrollador móvil',
    source: 'Comunidad en YouTube'
  },
  {
    quote:
      'Le da a Claude la capacidad de hacer ediciones quirúrgicas. Se siente como trabajar con un desarrollador humano.',
    author: 'Ingeniero de software',
    source: 'Comunidad en YouTube'
  }
];

export const PLANS = [
  {
    name: 'Comunidad',
    price: 'Gratis',
    note: 'Licencia MIT · para siempre',
    features: [
      'Todas las herramientas del producto',
      'Actualizaciones automáticas',
      'Soporte de la comunidad en Discord',
      'Uso personal y comercial'
    ],
    cta: 'Instalar ahora',
    href: '#empezar',
    featured: false
  },
  {
    name: 'Equipo',
    price: 'A medida',
    note: 'Para equipos de 5 a 50 personas',
    features: [
      'Soporte prioritario por correo',
      'Revisión de seguridad y cumplimiento',
      'Guía de despliegue y buenas prácticas',
      'Canal directo con el equipo'
    ],
    cta: 'Hablar con ventas',
    href: '#contacto',
    featured: true
  },
  {
    name: 'Empresa',
    price: 'A medida',
    note: 'Despliegues regulados',
    features: [
      'Políticas de comandos centralizadas',
      'Auditoría y retención de registros',
      'Onboarding técnico dedicado',
      'Acuerdo de nivel de servicio'
    ],
    cta: 'Solicitar propuesta',
    href: '#contacto',
    featured: false
  }
];

export const FAQ_ITEMS = [
  {
    q: '¿Qué es Desktop Commander?',
    a: 'Es un servidor MCP que conecta tu asistente de IA con el sistema de archivos y la terminal de tu equipo. Así puede explorar proyectos, editar archivos y ejecutar procesos reales sin salir del chat.'
  },
  {
    q: '¿Necesito créditos de API?',
    a: 'No. Funciona con la suscripción estándar de Claude Desktop o ChatGPT, sin llamadas facturadas por API. No hay costos adicionales más allá de tu suscripción.'
  },
  {
    q: '¿Cómo se diferencia de Cursor o Windsurf?',
    a: 'No vive dentro de un editor: opera sobre todo el sistema operativo. Lee archivos completos, trabaja en varios proyectos a la vez y aplica cambios en una sola pasada en lugar de exigir revisión constante.'
  },
  {
    q: '¿Se actualiza automáticamente?',
    a: 'Sí. Al instalarlo con npx o Smithery, Desktop Commander se actualiza a la última versión cuando reinicias tu cliente de IA. No hay proceso manual.'
  },
  {
    q: '¿Es seguro ejecutar comandos desde el chat?',
    a: 'Incluye protecciones como bloqueo de comandos peligrosos, prevención de traversal por symlinks e historial local de llamadas. No es un sandbox: conviene revisar SECURITY.md antes de desplegarlo en equipos compartidos.'
  }
];

export const FOOTER_COLUMNS = [
  {
    title: 'Producto',
    links: [
      { label: 'Capacidades', href: '#capacidades' },
      { label: 'Demostración', href: '#demostracion' },
      { label: 'Planes', href: '#planes' },
      { label: 'Novedades', href: '#faq' }
    ]
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Documentación', href: 'https://github.com/wonderwhy-er/DesktopCommanderMCP#readme' },
      { label: 'Preguntas frecuentes', href: '#faq' },
      { label: 'Seguridad', href: 'https://github.com/wonderwhy-er/DesktopCommanderMCP/blob/main/SECURITY.md' },
      { label: 'Privacidad', href: 'https://github.com/wonderwhy-er/DesktopCommanderMCP/blob/main/PRIVACY.md' }
    ]
  },
  {
    title: 'Comunidad',
    links: [
      { label: 'GitHub', href: 'https://github.com/wonderwhy-er/DesktopCommanderMCP' },
      { label: 'Discord', href: 'https://discord.gg/kQ27sNnZr7' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@wonderwhy-er/desktop-commander' },
      { label: 'Smithery', href: 'https://smithery.ai/server/@wonderwhy-er/desktop-commander' }
    ]
  }
];

export const INSTALL_COMMAND = 'npx @wonderwhy-er/desktop-commander';
