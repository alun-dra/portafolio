// Contenido de cada página de servicio (/servicios/<slug>/).
// Cada servicio apunta a una búsqueda distinta: evita repetir los mismos textos entre páginas.
export const services = [
  {
    slug: 'arquitectura-de-software',
    title: 'Arquitectura de Software',
    metaTitle: 'Arquitectura de Software en Chile | Álvaro Villalobos',
    metaDescription:
      'Diseño de arquitectura de software en Chile: stack tecnológico, modelado de datos, integraciones, seguridad y escalabilidad para sistemas que deben crecer.',
    heading: 'Arquitectura de software para sistemas que necesitan crecer',
    lead:
      'Diseño la estructura técnica de tu plataforma antes de escribir código: tecnologías, datos, integraciones, seguridad e infraestructura, para que el sistema sea estable, mantenible y escale sin tener que rehacerlo.',
    summary:
      'Diseño la estructura técnica de sistemas web, APIs, bases de datos, integraciones e infraestructura para que tu solución pueda crecer sin volverse difícil de mantener.',
    highlights: [
      'Diseño de arquitectura técnica',
      'Definición de stack tecnológico',
      'Modelado de datos',
      'Seguridad, escalabilidad y mantenibilidad',
    ],
    signals: [
      'Vas a construir un sistema nuevo y quieres elegir bien el stack desde el inicio.',
      'Tu sistema actual se volvió lento, frágil o difícil de modificar.',
      'Necesitas integrar varios sistemas que hoy no se comunican.',
      'Tu equipo de desarrollo necesita una guía técnica y estándares comunes.',
      'Debes migrar una aplicación antigua a tecnologías modernas o a la nube.',
    ],
    includes: [
      ['Diagnóstico técnico', 'Revisión de requerimientos, procesos y del sistema actual si existe, identificando riesgos y prioridades.'],
      ['Definición del stack', 'Selección de lenguajes, frameworks, base de datos e infraestructura según el problema, el presupuesto y el equipo.'],
      ['Modelado de datos', 'Diseño de entidades, relaciones e índices para que la información sea consistente y las consultas rápidas.'],
      ['Diseño de integraciones', 'Definición de APIs, contratos y flujos entre sistemas internos y servicios externos.'],
      ['Seguridad y escalabilidad', 'Autenticación, permisos, manejo de datos sensibles y estrategia para crecer en usuarios y carga.'],
      ['Documentación técnica', 'Diagramas, decisiones de arquitectura y guías para que cualquier equipo pueda desarrollar y mantener el sistema.'],
    ],
    technologies: ['React', 'Angular', 'Django', 'FastAPI', 'Go', 'Node.js', 'PostgreSQL', 'Docker', 'Nginx', 'Cloudflare'],
    relatedProjects: ['sistemas-internos-bibliotecas-uc', 'ciencia-abierta-uc'],
    faqs: [
      {
        question: '¿Qué entrega un servicio de arquitectura de software?',
        answer:
          'Un diseño técnico documentado: stack recomendado, diagrama de componentes, modelo de datos, definición de integraciones, lineamientos de seguridad y una estrategia de despliegue. Con eso el desarrollo avanza con menos incertidumbre, ya sea conmigo o con tu propio equipo.',
      },
      {
        question: '¿Puedo contratar solo la arquitectura y desarrollar con mi equipo?',
        answer:
          'Sí. Puedo diseñar la arquitectura, documentarla y acompañar a tu equipo con revisiones técnicas durante el desarrollo.',
      },
      {
        question: '¿Sirve para un sistema que ya existe?',
        answer:
          'Sí. Reviso el sistema actual, identifico los puntos críticos —rendimiento, acoplamiento, seguridad y deuda técnica— y propongo un plan de mejora por etapas, sin detener la operación.',
      },
    ],
    contactType: 'Arquitectura',
    topic: 'arquitectura de software',
  },
  {
    slug: 'desarrollo-web',
    title: 'Desarrollo Web a Medida',
    metaTitle: 'Desarrollo Web a Medida en Chile | Álvaro Villalobos',
    metaDescription:
      'Desarrollo de plataformas web, sistemas internos, dashboards y paneles administrativos a medida para empresas en Chile, con React, Angular y TypeScript.',
    heading: 'Desarrollo web a medida: plataformas y sistemas para tu empresa',
    lead:
      'Construyo plataformas web, sistemas internos, dashboards y paneles administrativos diseñados para tus procesos, no plantillas genéricas que obligan a adaptar el negocio al software.',
    summary:
      'Construyo plataformas web modernas, sistemas internos, dashboards, paneles administrativos y soluciones digitales a medida para empresas y equipos de trabajo.',
    highlights: [
      'React, Angular y TypeScript',
      'Sistemas administrativos',
      'Dashboards y paneles de gestión',
      'Experiencias responsive',
    ],
    signals: [
      'Gestionas procesos clave en planillas Excel o por correo.',
      'Necesitas un panel administrativo o dashboard con información actualizada.',
      'Quieres una plataforma para tus clientes, socios o usuarios.',
      'Tu sistema web actual es lento, se ve anticuado o no funciona bien en celulares.',
      'Las herramientas genéricas no se adaptan a tu forma de trabajar.',
    ],
    includes: [
      ['Sistemas administrativos', 'Gestión de usuarios, roles y permisos, formularios, flujos de aprobación y reportes.'],
      ['Dashboards y paneles de gestión', 'Indicadores, gráficos y vistas de información para tomar decisiones con datos actualizados.'],
      ['Plataformas para usuarios', 'Portales para clientes o socios con autenticación, contenido y servicios en línea.'],
      ['Diseño responsive', 'Interfaces que funcionan bien en computador, tablet y celular.'],
      ['Backend y base de datos', 'Lógica de negocio, APIs y modelo de datos construidos junto con la interfaz.'],
      ['Puesta en producción', 'Despliegue, dominio, SSL y documentación para operar el sistema desde el primer día.'],
    ],
    technologies: ['React', 'Angular', 'Vue', 'Next.js', 'TypeScript', 'Django', 'FastAPI', 'Node.js', 'PostgreSQL'],
    relatedProjects: ['ciencia-abierta-uc', 'beta-bibliotecas-uc', 'superintendencia-medio-ambiente'],
    faqs: [
      {
        question: '¿Qué diferencia hay entre un sistema web a medida y uno genérico?',
        answer:
          'Un sistema genérico obliga a adaptar tus procesos a la herramienta. Uno a medida se construye sobre tus flujos reales, se integra con lo que ya usas y puede crecer con nuevas funcionalidades cuando el negocio lo necesite.',
      },
      {
        question: '¿Cuánto demora desarrollar una plataforma web?',
        answer:
          'Depende del alcance. Partir con una primera versión funcional (MVP) con lo esencial suele ser lo más conveniente: permite usar el sistema antes y priorizar las siguientes etapas con información real. El plazo se define en la propuesta, después de la revisión inicial.',
      },
      {
        question: '¿Quién queda con el código del sistema?',
        answer:
          'Se acuerda en la propuesta. Lo recomendable es que tu empresa reciba el código fuente, la documentación y los accesos a la infraestructura, para tener control total del sistema.',
      },
    ],
    contactType: 'Plataforma web',
    topic: 'desarrollo web a medida',
  },
  {
    slug: 'apis-e-integraciones',
    title: 'Backend, APIs e Integraciones',
    metaTitle: 'Desarrollo de APIs e Integraciones | Álvaro Villalobos',
    metaDescription:
      'Desarrollo de APIs REST y backend con Django, FastAPI, Go y Node.js. Integración de sistemas, servicios externos y bases de datos para empresas en Chile.',
    heading: 'Desarrollo de APIs, backend e integración de sistemas',
    lead:
      'Desarrollo APIs y servicios backend robustos para conectar tus sistemas, aplicaciones y datos, y eliminar el trabajo manual de traspasar información de un lado a otro.',
    summary:
      'Desarrollo APIs robustas, servicios backend, integraciones con sistemas externos y procesos automatizados para conectar datos, usuarios y operaciones.',
    highlights: [
      'Django, FastAPI, Go y Node.js',
      'APIs REST',
      'Integraciones externas',
      'Documentación de APIs',
    ],
    signals: [
      'Tus sistemas no comparten información y hay que copiar datos a mano.',
      'Necesitas un backend para una aplicación web o móvil.',
      'Quieres exponer servicios o datos a clientes, socios u otras áreas.',
      'Tu API actual es lenta, inestable o no está documentada.',
      'Debes conectarte con un servicio externo: pagos, facturación, correo u otra plataforma.',
    ],
    includes: [
      ['APIs REST', 'Diseño de endpoints, validaciones, manejo de errores y versionado.'],
      ['Autenticación y permisos', 'Control de acceso por usuario, rol o aplicación, con buenas prácticas de seguridad.'],
      ['Integraciones externas', 'Conexión con plataformas de terceros, servicios web y sistemas institucionales.'],
      ['Procesamiento de datos', 'Tareas programadas, cargas masivas, sincronizaciones y transformación de información.'],
      ['Documentación', 'Especificación OpenAPI/Swagger para que otros equipos consuman la API sin fricción.'],
      ['Rendimiento y monitoreo', 'Optimización de consultas, caché y registros para detectar problemas a tiempo.'],
    ],
    technologies: ['Python', 'Django REST Framework', 'FastAPI', 'Go', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB'],
    relatedProjects: ['superintendencia-de-salud', 'sistemas-internos-bibliotecas-uc', 'ciencia-abierta-uc'],
    faqs: [
      {
        question: '¿Qué tecnología usas para desarrollar APIs?',
        answer:
          'Principalmente Python con Django REST Framework o FastAPI, Go y Node.js. La elección depende del tipo de carga, las integraciones necesarias y las tecnologías que ya usa tu equipo.',
      },
      {
        question: '¿Puedes integrar sistemas antiguos?',
        answer:
          'Sí. Cuando un sistema antiguo no tiene API, se puede construir una capa intermedia que lea y escriba su información de forma controlada, para conectarlo con plataformas modernas sin reemplazarlo de inmediato.',
      },
      {
        question: '¿La API queda documentada?',
        answer:
          'Sí. Cada API se entrega con documentación de sus endpoints, ejemplos de uso y la información necesaria para que otros desarrolladores la consuman o la mantengan.',
      },
    ],
    contactType: 'API / Integración',
    topic: 'desarrollo de APIs e integraciones',
  },
  {
    slug: 'automatizacion-de-procesos',
    title: 'Automatización de Procesos',
    metaTitle: 'Automatización de Procesos para Empresas | Álvaro Villalobos',
    metaDescription:
      'Automatización de procesos empresariales en Chile: flujos de aprobación, reportes, cargas de datos e integraciones que eliminan tareas manuales y errores.',
    heading: 'Automatización de procesos para empresas',
    lead:
      'Transformo tareas manuales y repetitivas en flujos automáticos: menos errores, menos tiempo perdido y más visibilidad sobre lo que pasa en tu operación.',
    summary:
      'Convierto tareas manuales y repetitivas en flujos automáticos: aprobaciones, reportes, cargas de datos y sincronización entre sistemas.',
    highlights: [
      'Flujos de aprobación',
      'Reportes automáticos',
      'Sincronización de datos',
      'Workflows con trazabilidad',
    ],
    signals: [
      'Tu equipo repite las mismas tareas manuales todas las semanas.',
      'Las aprobaciones se pierden entre correos y nadie sabe en qué etapa están.',
      'Los reportes se arman a mano juntando datos de varias fuentes.',
      'Hay errores frecuentes al traspasar información entre sistemas.',
      'Necesitas trazabilidad de quién hizo qué y cuándo.',
    ],
    includes: [
      ['Levantamiento del proceso', 'Mapeo del flujo actual, sus responsables y cuellos de botella antes de automatizar.'],
      ['Flujos de aprobación', 'Workflows con etapas, responsables, notificaciones y registro de cada acción.'],
      ['Reportes automáticos', 'Generación y envío programado de informes con datos consolidados.'],
      ['Sincronización de datos', 'Traspaso automático de información entre sistemas, planillas y bases de datos.'],
      ['Tareas programadas', 'Procesos que se ejecutan solos en horarios definidos, con alertas si algo falla.'],
      ['Paneles de seguimiento', 'Vista del estado de cada proceso para saber qué está pendiente y dónde se atasca.'],
    ],
    technologies: ['Python', 'Django', 'FastAPI', 'Camunda', 'Node.js', 'PostgreSQL', 'Docker', 'CI/CD'],
    relatedProjects: ['superintendencia-de-salud', 'sistemas-internos-bibliotecas-uc'],
    faqs: [
      {
        question: '¿Qué procesos se pueden automatizar?',
        answer:
          'Cualquier proceso con pasos repetitivos y reglas claras: aprobaciones, generación de reportes, carga y validación de datos, notificaciones, sincronización entre sistemas y tareas administrativas recurrentes.',
      },
      {
        question: '¿Hay que cambiar los sistemas que ya uso?',
        answer:
          'No necesariamente. En muchos casos la automatización se integra con las herramientas actuales y solo reemplaza los pasos manuales entre ellas.',
      },
      {
        question: '¿Cómo sé si conviene automatizar un proceso?',
        answer:
          'Si un proceso se repite seguido, consume horas de trabajo o genera errores frecuentes, suele convenir. En la revisión inicial evaluamos cuánto tiempo toma hoy y qué parte se puede automatizar primero para obtener resultados rápidos.',
      },
    ],
    contactType: 'Automatización',
    topic: 'automatización de procesos',
  },
  {
    slug: 'inteligencia-artificial',
    title: 'Inteligencia Artificial y Chatbots',
    metaTitle: 'Chatbots con IA y Automatización n8n | Álvaro Villalobos',
    metaDescription:
      'Desarrollo de chatbots con IA, agentes especializados y flujos automatizados con n8n para empresas en Chile. Integración con WhatsApp, CRM, correo y tus sistemas.',
    heading: 'Inteligencia artificial para empresas: chatbots, agentes y automatización con n8n',
    lead:
      'Creo chatbots, agentes de IA especializados y flujos automatizados con n8n que atienden clientes, responden consultas, procesan información y ejecutan tareas conectados a las herramientas que tu empresa ya usa.',
    summary:
      'Desarrollo chatbots con IA, agentes especializados y flujos con n8n que atienden consultas, procesan información y ejecutan tareas conectados a tus sistemas.',
    highlights: [
      'Chatbots con IA',
      'Agentes especializados',
      'Flujos con n8n',
      'Integración con WhatsApp y sistemas',
    ],
    signals: [
      'Respondes las mismas preguntas de clientes una y otra vez por WhatsApp, correo o web.',
      'Pierdes oportunidades porque nadie alcanza a contestar fuera de horario.',
      'Tu equipo pasa horas copiando datos de correos, formularios o documentos a otros sistemas.',
      'Quieres usar IA en tu empresa pero no sabes por dónde empezar ni qué conviene.',
      'Ya automatizas tareas simples y necesitas flujos que entiendan texto y tomen decisiones.',
    ],
    includes: [
      ['Chatbots con IA', 'Asistentes que conversan en lenguaje natural en tu sitio web, WhatsApp u otros canales, con la información de tu negocio.'],
      ['Agentes especializados', 'Agentes de IA con un rol definido —ventas, soporte, agendamiento o análisis— que usan herramientas y consultan tus sistemas.'],
      ['Flujos con n8n', 'Workflows que conectan aplicaciones, APIs y bases de datos para que la información fluya sola entre ellas.'],
      ['Base de conocimiento', 'Respuestas basadas en tus documentos, catálogos y preguntas frecuentes, no en información inventada.'],
      ['Integraciones', 'Conexión con WhatsApp, correo, Google Workspace, CRM, planillas, bases de datos y APIs propias.'],
      ['Derivación a personas', 'Reglas para traspasar la conversación a tu equipo cuando el caso lo requiere, con el contexto completo.'],
    ],
    technologies: ['n8n', 'OpenAI', 'Claude', 'WhatsApp', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Docker'],
    relatedProjects: [],
    faqs: [
      {
        question: '¿Qué es n8n y por qué lo uso?',
        answer:
          'n8n es una plataforma de automatización que conecta aplicaciones, APIs y modelos de IA mediante flujos visuales. Permite construir automatizaciones y agentes de forma rápida, se puede instalar en tu propio servidor para mantener el control de los datos y, cuando se necesita, se complementa con código a medida.',
      },
      {
        question: '¿El chatbot puede responder con la información de mi empresa?',
        answer:
          'Sí. El chatbot se configura con tus documentos, catálogo, precios, horarios y preguntas frecuentes, y se le indican límites claros sobre lo que puede y no puede responder. Cuando no sabe algo o el caso es delicado, deriva la conversación a una persona.',
      },
      {
        question: '¿Se puede conectar con WhatsApp?',
        answer:
          'Sí. El chatbot o agente puede atender por WhatsApp, además del sitio web, correo u otros canales, y registrar cada conversación o solicitud en tus sistemas, como un CRM o una planilla.',
      },
      {
        question: '¿Qué diferencia hay entre un chatbot y un agente de IA?',
        answer:
          'Un chatbot conversa y responde preguntas. Un agente, además, puede ejecutar acciones: consultar un sistema, agendar una reunión, crear un registro, enviar un correo o derivar una tarea, siguiendo las reglas que se le definen.',
      },
    ],
    contactType: 'IA / Chatbot',
    topic: 'un chatbot o automatización con inteligencia artificial',
  },
  {
    slug: 'infraestructura-y-devops',
    title: 'Infraestructura, Deploy y DevOps',
    metaTitle: 'Infraestructura, Deploy y DevOps en Chile | Álvaro Villalobos',
    metaDescription:
      'Infraestructura y DevOps para aplicaciones web: Docker, Linux, Nginx, CI/CD, Cloudflare, SSL y dominios. Despliegues estables y seguros en producción.',
    heading: 'Infraestructura, deploy y DevOps para aplicaciones en producción',
    lead:
      'Preparo y configuro los entornos donde vive tu sistema —servidores, contenedores, despliegues automáticos, dominios y seguridad— para que la aplicación funcione estable y se pueda actualizar sin miedo.',
    summary:
      'Implemento entornos de producción, servidores, despliegues, Docker, Nginx, Linux, dominios, SSL y configuración necesaria para operar sistemas reales.',
    highlights: [
      'Docker y Linux',
      'Nginx, Gunicorn y servidores',
      'Deploy en producción',
      'Cloudflare, SSL y dominios',
    ],
    signals: [
      'Publicar una nueva versión es un proceso manual y riesgoso.',
      'Tu sitio o sistema se cae, es lento o tiene problemas con el certificado SSL.',
      'Necesitas llevar una aplicación a producción por primera vez.',
      'Quieres migrar a contenedores o a la nube.',
      'No tienes claro cómo están configurados tus servidores ni quién los administra.',
    ],
    includes: [
      ['Contenedores con Docker', 'Aplicaciones empaquetadas para ejecutarse igual en desarrollo y en producción.'],
      ['CI/CD', 'Pipelines que prueban y despliegan automáticamente cada cambio.'],
      ['Servidores Linux', 'Configuración y endurecimiento de servidores, Nginx y Gunicorn.'],
      ['Dominios, DNS y SSL', 'Configuración de dominios, certificados y Cloudflare para seguridad y rendimiento.'],
      ['Despliegue en la nube', 'Publicación en proveedores cloud y plataformas de hosting según el proyecto.'],
      ['Documentación operativa', 'Procedimientos de despliegue, respaldo y recuperación documentados.'],
    ],
    technologies: ['Docker', 'Linux', 'Nginx', 'Gunicorn', 'GitLab CI/CD', 'Cloudflare', 'Azure'],
    relatedProjects: ['sistemas-internos-bibliotecas-uc'],
    faqs: [
      {
        question: '¿Qué es DevOps y por qué le sirve a mi empresa?',
        answer:
          'DevOps es un conjunto de prácticas que une el desarrollo con la operación del sistema: despliegues automatizados, entornos reproducibles y monitoreo. En la práctica significa publicar mejoras más seguido y con menos riesgo de romper producción.',
      },
      {
        question: '¿Puedes revisar una infraestructura que ya existe?',
        answer:
          'Sí. Reviso servidores, configuraciones, dominios y procesos de despliegue, identifico riesgos y propongo mejoras priorizadas.',
      },
      {
        question: '¿Trabajas con proveedores cloud?',
        answer:
          'Sí. He trabajado con Azure, servidores Linux y plataformas de despliegue con contenedores, además de Cloudflare para DNS, seguridad y rendimiento. La elección depende de los costos, los requisitos y el equipo que operará el sistema.',
      },
    ],
    contactType: 'Infraestructura',
    topic: 'infraestructura y DevOps',
  },
  {
    slug: 'aplicaciones-moviles',
    title: 'Aplicaciones Móviles',
    metaTitle: 'Desarrollo de Apps Móviles con Flutter | Álvaro Villalobos',
    metaDescription:
      'Desarrollo de aplicaciones móviles para Android e iOS con Flutter, conectadas a tu backend y publicadas en App Store y Google Play.',
    heading: 'Desarrollo de aplicaciones móviles para Android e iOS',
    lead:
      'Desarrollo apps móviles con Flutter, con un solo código para Android e iOS, conectadas a tu backend y publicadas en App Store y Google Play.',
    summary:
      'Apps para Android e iOS con Flutter, conectadas a tu backend y publicadas en las tiendas oficiales.',
    highlights: [
      'Flutter Android/iOS',
      'Backend y APIs para la app',
      'Publicación en App Store',
      'Publicación en Google Play',
    ],
    signals: [
      'Tus clientes o tu equipo necesitan usar tu servicio desde el celular.',
      'Necesitas notificaciones, cámara, ubicación u otras funciones del dispositivo.',
      'Quieres una app para Android e iOS sin mantener dos desarrollos separados.',
      'Tu equipo en terreno necesita registrar información desde el teléfono.',
    ],
    includes: [
      ['App multiplataforma', 'Una sola base de código en Flutter para Android e iOS.'],
      ['Backend y APIs', 'Servicios de usuarios, datos y lógica de negocio que la app consume.'],
      ['Experiencia móvil', 'Pantallas y flujos pensados para el uso en el celular.'],
      ['Publicación en tiendas', 'Preparación y publicación en App Store y Google Play.'],
      ['Mantención y versiones', 'Actualizaciones, corrección de errores y nuevas funcionalidades.'],
    ],
    technologies: ['Flutter', 'Dart', 'Android', 'iOS', 'FastAPI', 'Django', 'Node.js', 'PostgreSQL'],
    relatedProjects: [],
    faqs: [
      {
        question: '¿Por qué desarrollar con Flutter?',
        answer:
          'Flutter permite crear apps para Android e iOS con una sola base de código y un rendimiento cercano al nativo. Eso reduce el costo de desarrollo y simplifica la mantención.',
      },
      {
        question: '¿Te encargas de publicar la app en las tiendas?',
        answer:
          'Sí. Preparo la app y gestiono la publicación en App Store y Google Play. Lo recomendable es que las cuentas de desarrollador estén a nombre de tu empresa.',
      },
      {
        question: '¿Necesito también una versión web?',
        answer:
          'Depende de tus usuarios. Muchas veces conviene una plataforma web para la administración y una app móvil para el uso diario; ambas pueden compartir el mismo backend.',
      },
    ],
    contactType: 'App móvil',
    topic: 'desarrollo de una aplicación móvil',
  },
  {
    slug: 'consultoria-tecnologica',
    title: 'Consultoría Tecnológica',
    metaTitle: 'Consultoría Tecnológica y de Software | Álvaro Villalobos',
    metaDescription:
      'Consultoría tecnológica para empresas en Chile: evaluación de sistemas, decisiones técnicas, QA, documentación, soporte y mantención de software.',
    heading: 'Consultoría tecnológica, QA y soporte de software',
    lead:
      'Acompaño a empresas y equipos a tomar mejores decisiones técnicas, mejorar la calidad de sus sistemas y mantenerlos funcionando en el tiempo.',
    summary:
      'Evaluación técnica, asesoría en decisiones, QA, documentación, soporte y mantención para sistemas en producción.',
    highlights: [
      'Evaluación técnica',
      'QA y documentación',
      'Soporte y mantención',
      'Acompañamiento a equipos',
    ],
    signals: [
      'Debes decidir entre mejorar un sistema existente o construir uno nuevo.',
      'Recibiste propuestas de proveedores y necesitas evaluarlas técnicamente.',
      'Tu sistema no tiene documentación y depende de una sola persona.',
      'Aparecen errores en producción y falta un proceso de pruebas.',
      'Necesitas soporte y mantención continua para un sistema en uso.',
    ],
    includes: [
      ['Evaluación técnica', 'Revisión de código, arquitectura, seguridad y rendimiento, con un informe de hallazgos y prioridades.'],
      ['Asesoría en decisiones', 'Apoyo para elegir tecnologías, proveedores y estrategias de desarrollo.'],
      ['QA y pruebas', 'Definición de pruebas y procesos de control de calidad para reducir errores en producción.'],
      ['Documentación técnica', 'Documentación de sistemas, procesos de despliegue y manuales de operación.'],
      ['Soporte y mantención', 'Corrección de errores, actualizaciones de seguridad y mejoras continuas.'],
      ['Acompañamiento a equipos', 'Revisiones técnicas y buenas prácticas para equipos de desarrollo.'],
    ],
    technologies: ['Arquitectura de software', 'QA', 'Documentación técnica', 'Revisión de código', 'Git', 'CI/CD'],
    relatedProjects: ['sistemas-internos-bibliotecas-uc', 'superintendencia-medio-ambiente'],
    faqs: [
      {
        question: '¿En qué casos conviene una consultoría tecnológica?',
        answer:
          'Cuando hay que tomar una decisión técnica importante, cuando un sistema da problemas y no está claro por qué, o cuando se necesita una opinión independiente sobre una propuesta o un proveedor.',
      },
      {
        question: '¿Das soporte a sistemas que no desarrollaste?',
        answer:
          'Sí. Primero reviso el sistema para entender su estado y sus riesgos, y luego acordamos un plan de soporte y mejoras.',
      },
      {
        question: '¿Qué entregas al final de una evaluación técnica?',
        answer:
          'Un informe con los hallazgos, su nivel de riesgo y recomendaciones priorizadas, explicado en lenguaje claro para que puedas tomar decisiones.',
      },
    ],
    contactType: 'Consultoría',
    topic: 'consultoría tecnológica',
  },
]

export const servicePath = (service) => `/servicios/${service.slug}/`
