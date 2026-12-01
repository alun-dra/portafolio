// Contenido tipo artículo de cada página de servicio, por slug.
// Cada sección se renderiza con su propio H2 y aparece en el índice "En este artículo".
// Tipos de bloque: paragraphs (texto), list (viñetas), steps (pasos numerados) y
// signals: true (usa la lista "¿Cuándo lo necesitas?" definida en services.js).
export const serviceArticles = {
  'arquitectura-de-software': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es la arquitectura de software?',
        paragraphs: [
          'La arquitectura de software es el conjunto de decisiones fundamentales sobre cómo se construye un sistema: qué componentes lo forman, cómo se comunican entre sí, dónde y cómo se guardan los datos, cómo se protege la información y en qué infraestructura se ejecuta. Es el plano del sistema, del mismo modo que un arquitecto diseña los planos de un edificio antes de que empiece la obra.',
          'Estas son las decisiones más difíciles y costosas de cambiar más adelante. Modificar un botón toma minutos; cambiar la base de datos o la forma en que se comunican los módulos de un sistema en producción puede tomar meses. Por eso conviene tomarlas con método y no al apuro.',
        ],
      },
      {
        id: 'que-hace',
        heading: '¿Qué hace un arquitecto de software?',
        paragraphs: [
          'Un arquitecto de software traduce las necesidades del negocio en un diseño técnico. Su trabajo no es solo elegir tecnologías, sino equilibrar requisitos que muchas veces compiten entre sí: rapidez de desarrollo, costo, seguridad, rendimiento, facilidad de mantención y capacidad de crecer.',
          'En la práctica, el rol incluye:',
        ],
        list: [
          'Entender los procesos, usuarios y objetivos que el sistema debe resolver.',
          'Definir el stack tecnológico: lenguajes, frameworks, base de datos e infraestructura.',
          'Diseñar los componentes del sistema y cómo se integran entre sí y con servicios externos.',
          'Establecer lineamientos de seguridad, rendimiento y calidad de código.',
          'Documentar las decisiones para que el equipo de desarrollo las pueda ejecutar.',
          'Acompañar el desarrollo para que lo construido respete el diseño.',
        ],
      },
      {
        id: 'por-que',
        heading: '¿Por qué tu empresa necesita una buena arquitectura?',
        paragraphs: [
          'La mayoría de los problemas caros en software no vienen de un error de programación, sino de decisiones de arquitectura tomadas al apuro: una base de datos mal modelada, sistemas acoplados que no se pueden cambiar por separado o una infraestructura que no aguanta el crecimiento.',
          'Una arquitectura bien pensada reduce esos riesgos: permite agregar funcionalidades sin romper lo existente, facilita que nuevas personas se incorporen al proyecto, mantiene los costos de infraestructura bajo control y hace que el sistema responda bien cuando crece la cantidad de usuarios o de datos.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo diseño la arquitectura de un sistema',
        steps: [
          ['Entiendo el negocio', 'Reviso los procesos, los usuarios, los volúmenes de información esperados y las restricciones reales de presupuesto, plazo y equipo. Si ya existe un sistema, lo analizo para entender qué funciona y qué no.'],
          ['Defino los requisitos de calidad', 'Identifico qué es crítico en cada caso: disponibilidad, seguridad de los datos, tiempos de respuesta, integraciones obligatorias o facilidad de mantención.'],
          ['Diseño la solución', 'Propongo los componentes del sistema, el modelo de datos, las integraciones y la infraestructura, comparando alternativas y explicando sus pros y contras.'],
          ['Documento y acompaño', 'Entrego diagramas, decisiones de arquitectura y guías técnicas, y acompaño el desarrollo para resolver dudas y ajustar el diseño cuando aparece información nueva.'],
        ],
      },
      {
        id: 'decisiones-clave',
        heading: 'Monolito, microservicios y otras decisiones clave',
        paragraphs: [
          'Una de las preguntas más comunes es si un sistema debe construirse como un monolito o con microservicios. No hay una respuesta universal: un monolito bien organizado suele ser la opción más simple y económica para empezar, mientras que los microservicios tienen sentido cuando hay equipos independientes, partes del sistema con cargas muy distintas o necesidades de despliegue separadas.',
          'Lo mismo ocurre con la base de datos (relacional como PostgreSQL o documental como MongoDB), la forma de comunicación entre sistemas (APIs REST, eventos o colas de mensajes) y la infraestructura (servidores propios, contenedores o servicios en la nube). Mi trabajo es elegir la opción que mejor calza con tu realidad, no la que está de moda.',
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene contratar un arquitecto de software?',
        paragraphs: ['Contratar arquitectura de software es especialmente útil en estas situaciones:'],
        signals: true,
      },
    ],
  },

  'desarrollo-web': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es el desarrollo web a medida?',
        paragraphs: [
          'El desarrollo web a medida consiste en construir una plataforma o sistema web diseñado específicamente para los procesos, usuarios y objetivos de una empresa, en lugar de adaptar el negocio a un software genérico o a una plantilla.',
          'Un sistema web se usa desde el navegador, sin instalar nada, en computador, tablet o celular. Puede ser un sistema interno para el equipo, un panel administrativo, un dashboard de indicadores o un portal para clientes, y se conecta con las bases de datos y servicios que la empresa ya utiliza.',
        ],
      },
      {
        id: 'tipos',
        heading: 'Tipos de plataformas web que desarrollo',
        list: [
          'Sistemas internos y de gestión: control de operaciones, inventario, solicitudes, agendamiento u otros procesos propios.',
          'Paneles administrativos: gestión de usuarios, roles, contenidos y configuraciones.',
          'Dashboards: indicadores y reportes con datos actualizados para la toma de decisiones.',
          'Portales para clientes o socios: acceso a información, trámites y servicios en línea.',
          'Plataformas institucionales: sitios y sistemas de alto uso para organizaciones públicas y educativas.',
        ],
      },
      {
        id: 'ventajas',
        heading: 'Ventajas de un sistema web a medida frente a uno genérico',
        paragraphs: [
          'Cuando una empresa crece, las planillas, los correos y las herramientas genéricas empiezan a quedar cortas. Un sistema web a medida centraliza la información, ordena los flujos de trabajo y le entrega a cada persona lo que necesita para operar.',
        ],
        list: [
          'Se adapta a tu forma de trabajar, no al revés.',
          'Centraliza la información en un solo lugar y evita las planillas duplicadas.',
          'Se integra con los sistemas que ya usas mediante APIs.',
          'Crece por etapas: se agregan funcionalidades cuando el negocio las necesita.',
          'Tienes control sobre el código, los datos y la infraestructura.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo desarrollo una plataforma web',
        steps: [
          ['Levantamiento', 'Definimos qué problema resuelve el sistema, quiénes lo usarán y cuáles son las funcionalidades esenciales para una primera versión.'],
          ['Diseño técnico y de experiencia', 'Diseño la arquitectura, el modelo de datos y los flujos de pantallas, priorizando que el sistema sea fácil de usar.'],
          ['Desarrollo por etapas', 'Construyo frontend y backend en entregas incrementales, para que puedas revisar avances reales y ajustar prioridades.'],
          ['Puesta en producción y soporte', 'Publico el sistema con dominio, SSL y respaldos, entrego documentación y acompaño la etapa de uso inicial.'],
        ],
      },
      {
        id: 'tecnologias',
        heading: 'Tecnologías para desarrollo web',
        paragraphs: [
          'En el frontend trabajo con React, Angular, Vue y TypeScript, frameworks maduros y ampliamente usados que facilitan encontrar profesionales para mantener el sistema en el futuro. En el backend uso Python (Django y FastAPI), Node.js o Go, con bases de datos como PostgreSQL o MySQL.',
          'La elección depende del proyecto: no hay un stack único para todo. Lo importante es que la tecnología responda al problema, al presupuesto y al equipo que mantendrá el sistema.',
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene desarrollar un sistema web a medida?',
        paragraphs: ['Un sistema web a medida suele ser la mejor opción cuando:'],
        signals: true,
      },
    ],
  },

  'apis-e-integraciones': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es una API y para qué sirve?',
        paragraphs: [
          'Una API (Application Programming Interface o interfaz de programación de aplicaciones) es un mecanismo que permite que dos sistemas se comuniquen entre sí de forma estructurada. Por ejemplo, cuando una aplicación móvil muestra tus pedidos, lo que hace es consultar una API que entrega esa información desde el servidor.',
          'Las APIs son la base de casi todo el software moderno: conectan el frontend con el backend, permiten integrar plataformas de pago, facturación o correo, y hacen posible que distintos sistemas de una empresa compartan información sin intervención manual.',
        ],
      },
      {
        id: 'backend',
        heading: '¿Qué es el backend?',
        paragraphs: [
          'El backend es la parte del sistema que el usuario no ve: la lógica de negocio, las reglas, los permisos, el procesamiento de datos y la comunicación con la base de datos. Un backend bien construido es el que permite que una plataforma sea confiable, segura y rápida, aunque la interfaz cambie con el tiempo.',
        ],
      },
      {
        id: 'integracion',
        heading: 'Integración de sistemas: el problema de los datos aislados',
        paragraphs: [
          'Hoy casi ninguna empresa trabaja con un solo sistema: hay un ERP, un CRM, plataformas de pago, planillas y aplicaciones propias. Cuando no se comunican, la información se duplica, se desactualiza y alguien termina copiándola a mano.',
          'La integración de sistemas resuelve ese problema conectando las plataformas mediante APIs, sincronizaciones programadas o capas intermedias, de modo que la información se ingrese una sola vez y esté disponible donde se necesita.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo desarrollo APIs robustas',
        steps: [
          ['Diseño del contrato', 'Defino los recursos, endpoints, formatos de datos y errores antes de programar, para que quienes consumirán la API puedan trabajar en paralelo.'],
          ['Seguridad desde el inicio', 'Autenticación, permisos por rol, validación de los datos de entrada y protección frente a abusos.'],
          ['Rendimiento', 'Consultas optimizadas, paginación y caché cuando corresponde, para responder rápido incluso con grandes volúmenes de información.'],
          ['Documentación y pruebas', 'Documentación OpenAPI/Swagger y pruebas automatizadas para que la API sea fácil de consumir y de mantener.'],
        ],
      },
      {
        id: 'tecnologias',
        heading: 'Tecnologías para APIs y backend',
        paragraphs: [
          'Desarrollo APIs REST principalmente con Python —Django REST Framework para sistemas con mucha lógica de negocio y FastAPI para servicios rápidos y livianos—, además de Go para servicios de alto rendimiento y Node.js con Express. Trabajo con bases de datos PostgreSQL, MySQL, MongoDB, SQL Server y Oracle, según lo que requiera cada integración.',
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo necesitas desarrollar una API o integrar sistemas?',
        paragraphs: ['Estas son las señales más comunes:'],
        signals: true,
      },
    ],
  },

  'automatizacion-de-procesos': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es la automatización de procesos?',
        paragraphs: [
          'La automatización de procesos consiste en usar software para que tareas repetitivas se ejecuten solas, con reglas definidas y sin intervención manual. Puede ir desde algo simple, como generar y enviar un reporte cada lunes, hasta flujos completos con etapas, responsables, plazos y aprobaciones.',
          'No se trata de reemplazar a las personas, sino de liberarlas del trabajo mecánico para que dediquen su tiempo a las tareas que sí requieren criterio.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Beneficios de automatizar procesos en tu empresa',
        paragraphs: [
          'Muchas empresas dedican horas cada semana a tareas que un sistema podría hacer solo: consolidar planillas, enviar reportes, pedir aprobaciones por correo o traspasar datos entre plataformas. Además de costar tiempo, cada paso manual es una oportunidad de error. Automatizar entrega:',
        ],
        list: [
          'Ahorro de horas de trabajo en tareas repetitivas.',
          'Menos errores de digitación y de traspaso de información.',
          'Procesos más rápidos y con plazos predecibles.',
          'Trazabilidad: registro de quién hizo qué y cuándo.',
          'Información disponible en tiempo real para tomar decisiones.',
        ],
      },
      {
        id: 'ejemplos',
        heading: 'Ejemplos de procesos que se pueden automatizar',
        list: [
          'Flujos de aprobación de solicitudes, compras o documentos.',
          'Generación y envío automático de reportes e indicadores.',
          'Carga, validación y consolidación de datos desde planillas.',
          'Sincronización de información entre sistemas.',
          'Notificaciones y recordatorios por vencimientos o cambios de estado.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo automatizo un proceso',
        steps: [
          ['Mapeo del proceso actual', 'Identifico cada paso, responsable, regla y punto de demora. Muchas veces el solo hecho de mapear el proceso revela pasos innecesarios.'],
          ['Rediseño', 'Simplifico el flujo antes de automatizarlo, para no digitalizar un proceso ineficiente.'],
          ['Implementación', 'Elijo la herramienta adecuada: tareas programadas, integraciones mediante APIs o un motor de workflows como Camunda para procesos con muchas etapas.'],
          ['Seguimiento', 'Incorporo alertas, registros y paneles para conocer en todo momento el estado de cada proceso y detectar fallas a tiempo.'],
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene automatizar un proceso?',
        paragraphs: ['Es momento de automatizar cuando:'],
        signals: true,
      },
    ],
  },

  'inteligencia-artificial': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Cómo puede usar la inteligencia artificial una empresa?',
        paragraphs: [
          'La inteligencia artificial generativa —modelos como los de OpenAI (ChatGPT) o Anthropic (Claude)— permite que un sistema entienda texto, responda en lenguaje natural, resuma documentos, clasifique información y tome decisiones simples. Para una empresa, el valor no está en usar un chat por separado, sino en integrar esa capacidad en sus procesos: en la atención de clientes, en el manejo de correos y documentos, y en las tareas que hoy se hacen a mano.',
          'Eso es lo que hago: diseño y construyo chatbots, agentes de IA especializados y flujos automatizados con n8n que se conectan con las herramientas que ya usas, para que la IA trabaje dentro de tu operación y no al lado de ella.',
        ],
      },
      {
        id: 'chatbots',
        heading: 'Chatbots con IA para atención de clientes',
        paragraphs: [
          'Un chatbot con inteligencia artificial conversa con tus clientes en lenguaje natural, a cualquier hora, en tu sitio web o por WhatsApp. A diferencia de los bots antiguos basados en menús rígidos, entiende preguntas escritas de muchas formas y responde con la información real de tu negocio: productos, precios, horarios, políticas o el estado de una solicitud.',
          'Un buen chatbot no intenta resolverlo todo. Se configura con límites claros, registra cada conversación y deriva a una persona cuando el caso lo requiere, entregándole el contexto completo para que el cliente no tenga que repetir su problema.',
        ],
      },
      {
        id: 'agentes',
        heading: 'Agentes de IA especializados',
        paragraphs: [
          'Un agente de IA va un paso más allá del chatbot: además de conversar, puede usar herramientas y ejecutar acciones. Cada agente tiene un rol específico y un conjunto de acciones permitidas, por ejemplo:',
        ],
        list: [
          'Agente de ventas: califica prospectos, responde dudas comerciales y agenda reuniones.',
          'Agente de soporte: resuelve consultas frecuentes, revisa el estado de pedidos o tickets y escala los casos complejos.',
          'Agente administrativo: lee correos, facturas o formularios, extrae los datos y los registra en tus sistemas.',
          'Agente de análisis: resume información, genera reportes y alerta sobre situaciones que requieren atención.',
        ],
      },
      {
        id: 'n8n',
        heading: 'Automatización con n8n',
        paragraphs: [
          'n8n es una plataforma de automatización de flujos de trabajo que conecta cientos de aplicaciones, APIs, bases de datos y modelos de IA. Es la base sobre la que construyo la mayoría de los chatbots, agentes y automatizaciones: cada flujo define qué lo activa —un mensaje, un correo, un formulario, un horario o un evento en otro sistema— y qué pasos ejecuta después.',
          'Una ventaja importante de n8n es que se puede instalar en un servidor propio, lo que mantiene los datos de la empresa bajo su control. Y cuando un flujo necesita lógica más compleja, lo complemento con código a medida en Python o Node.js. Algunos ejemplos de lo que se puede automatizar:',
        ],
        list: [
          'Responder y clasificar mensajes de WhatsApp, correo o formularios web.',
          'Registrar prospectos y conversaciones en un CRM o en Google Sheets.',
          'Leer documentos o correos y extraer datos con IA para cargarlos en otro sistema.',
          'Enviar notificaciones, recordatorios y reportes automáticos.',
          'Sincronizar información entre aplicaciones que no se comunican entre sí.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo implemento un chatbot o agente de IA',
        steps: [
          ['Identifico el caso de uso', 'Reviso qué tareas consumen más tiempo o qué consultas se repiten más, y elijo un primer caso con impacto claro y medible.'],
          ['Preparo la información', 'Reúno los documentos, preguntas frecuentes y datos que el chatbot o agente necesita, y defino qué puede responder y qué no.'],
          ['Construyo los flujos', 'Desarrollo el agente y sus flujos en n8n, conectados a tus canales (web, WhatsApp, correo) y a tus sistemas.'],
          ['Pruebo y ajusto', 'Lo pruebo con conversaciones reales, corrijo respuestas, ajusto las reglas de derivación y dejo registros para revisar su desempeño en el tiempo.'],
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene implementar IA en tu empresa?',
        paragraphs: ['Un chatbot, un agente o una automatización con IA suelen dar resultados rápidos cuando:'],
        signals: true,
      },
    ],
  },

  'infraestructura-y-devops': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es DevOps?',
        paragraphs: [
          'DevOps es una forma de trabajar que une el desarrollo de software (Dev) con su operación en producción (Ops). Su objetivo es que publicar una nueva versión de un sistema sea un proceso rápido, repetible y seguro, en lugar de una tarea manual llena de riesgos.',
          'En la práctica, DevOps se apoya en herramientas como los contenedores (Docker), la integración y el despliegue continuo (CI/CD), la configuración versionada de la infraestructura y el monitoreo de los sistemas en producción.',
        ],
      },
      {
        id: 'infraestructura',
        heading: 'La infraestructura también es parte del producto',
        paragraphs: [
          'Un buen sistema puede fallar por una mala infraestructura: caídas, certificados vencidos, despliegues manuales que rompen producción o servidores sin respaldo. La operación es tan importante como el código.',
          'Una infraestructura bien configurada define si un sistema está disponible cuando los usuarios lo necesitan, si responde rápido, si los datos están respaldados y si una actualización puede hacerse sin interrumpir la operación.',
        ],
      },
      {
        id: 'componentes',
        heading: 'Componentes de una infraestructura moderna',
        list: [
          'Contenedores Docker: empaquetan la aplicación con todo lo que necesita para ejecutarse igual en cualquier entorno.',
          'Pipelines de CI/CD: prueban y despliegan automáticamente cada cambio aprobado.',
          'Servidores web y de aplicaciones: Nginx y Gunicorn configurados para seguridad y rendimiento.',
          'DNS, CDN y certificados SSL: Cloudflare para proteger y acelerar el sitio, con HTTPS en todo momento.',
          'Respaldos y monitoreo: copias de seguridad periódicas y alertas ante caídas o errores.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo preparo un entorno de producción',
        steps: [
          ['Diagnóstico', 'Reviso cómo se despliega hoy el sistema, dónde está alojado y cuáles son sus puntos de falla.'],
          ['Contenedores y configuración', 'Empaqueto la aplicación con Docker y dejo la configuración versionada y documentada.'],
          ['Automatización del despliegue', 'Configuro pipelines de CI/CD para que cada cambio se pruebe y publique de forma controlada.'],
          ['Seguridad y operación', 'Configuro dominios, SSL, cabeceras de seguridad, respaldos y monitoreo, y documento los procedimientos de operación.'],
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo necesitas mejorar tu infraestructura?',
        paragraphs: ['Estas situaciones indican que tu infraestructura necesita atención:'],
        signals: true,
      },
    ],
  },

  'aplicaciones-moviles': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es Flutter y por qué usarlo?',
        paragraphs: [
          'Flutter es un framework creado por Google para desarrollar aplicaciones móviles para Android e iOS a partir de una sola base de código. A diferencia de desarrollar dos apps nativas por separado, con Flutter se escribe el código una vez y se compila para ambas plataformas, con un rendimiento y una apariencia muy cercanos a los de una app nativa.',
          'Para la mayoría de las empresas esto significa un menor costo de desarrollo, tiempos de entrega más cortos y una mantención más simple, porque cada mejora se implementa una sola vez.',
        ],
      },
      {
        id: 'app-o-web',
        heading: '¿Tu empresa necesita una app móvil o una plataforma web?',
        paragraphs: [
          'Una aplicación móvil tiene sentido cuando tus usuarios necesitan acceso rápido desde el celular, notificaciones o funciones del dispositivo como la cámara o la ubicación.',
          'Si tus usuarios trabajan principalmente desde un computador o solo consultan información de vez en cuando, una plataforma web responsive puede ser suficiente. Muchas veces la mejor solución combina ambas: una plataforma web para administrar y una app móvil para el uso diario, compartiendo el mismo backend.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo desarrollo una aplicación móvil',
        steps: [
          ['Definición', 'Definimos los usuarios, las funcionalidades esenciales y qué funciones del dispositivo se necesitan.'],
          ['Diseño de la experiencia', 'Diseño pantallas y flujos pensados para el uso con una mano, conexiones intermitentes y sesiones cortas.'],
          ['Desarrollo de la app y el backend', 'Construyo la app en Flutter junto con las APIs y la base de datos que la sostienen.'],
          ['Publicación', 'Preparo la app y gestiono la publicación en App Store y Google Play, incluyendo las revisiones de cada tienda.'],
        ],
      },
      {
        id: 'publicacion',
        heading: 'Publicación en App Store y Google Play',
        paragraphs: [
          'Publicar una app no es solo subir un archivo: cada tienda tiene requisitos de privacidad, contenido, íconos, capturas de pantalla y revisiones que pueden rechazar una versión. Me encargo de preparar todo ese proceso para que la app llegue a los usuarios sin contratiempos, y de publicar las actualizaciones posteriores.',
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene desarrollar una app móvil?',
        paragraphs: ['Una app móvil es una buena inversión cuando:'],
        signals: true,
      },
    ],
  },

  'consultoria-tecnologica': {
    published: '2026-12-01',
    updated: '2026-12-01',
    sections: [
      {
        id: 'que-es',
        heading: '¿Qué es una consultoría tecnológica?',
        paragraphs: [
          'Una consultoría tecnológica es una asesoría experta para tomar decisiones sobre software e infraestructura con información, en vez de intuición. Puede enfocarse en evaluar un sistema existente, definir una estrategia, revisar propuestas de proveedores o mejorar la forma en que trabaja un equipo de desarrollo.',
          'No siempre se necesita construir algo nuevo. A veces lo que falta es una mirada técnica externa: evaluar si conviene mejorar un sistema o reemplazarlo, ordenar la documentación o definir prioridades.',
        ],
      },
      {
        id: 'areas',
        heading: 'Áreas en las que te puedo ayudar',
        list: [
          'Evaluación técnica de sistemas: código, arquitectura, seguridad y rendimiento.',
          'Decisión entre mejorar un sistema existente o reemplazarlo.',
          'Revisión técnica de propuestas y cotizaciones de proveedores.',
          'Definición de procesos de QA y pruebas para reducir errores en producción.',
          'Documentación técnica de sistemas que dependen del conocimiento de pocas personas.',
          'Soporte y mantención de sistemas en producción.',
        ],
      },
      {
        id: 'qa-documentacion',
        heading: 'QA y documentación: lo que evita los problemas futuros',
        paragraphs: [
          'Muchos de los incidentes en sistemas en producción se repiten por la falta de dos prácticas simples: pruebas y documentación. Un proceso de QA define cómo se verifica cada cambio antes de publicarlo, y la documentación técnica permite que cualquier persona entienda cómo funciona el sistema y cómo operarlo, sin depender de la memoria de quien lo construyó.',
        ],
      },
      {
        id: 'como-lo-hago',
        heading: 'Cómo trabajo una consultoría',
        steps: [
          ['Entendimiento del contexto', 'Converso con las personas involucradas para entender el problema, las restricciones y lo que se espera de la consultoría.'],
          ['Revisión técnica', 'Analizo el código, la arquitectura, la infraestructura o las propuestas, según corresponda.'],
          ['Informe y recomendaciones', 'Entrego hallazgos priorizados por riesgo e impacto, explicados en lenguaje claro y con pasos concretos.'],
          ['Acompañamiento', 'Si lo necesitas, acompaño la implementación de las recomendaciones o el soporte continuo del sistema.'],
        ],
      },
      {
        id: 'cuando',
        heading: '¿Cuándo conviene una consultoría tecnológica?',
        paragraphs: ['Una mirada externa es especialmente útil cuando:'],
        signals: true,
      },
    ],
  },
}

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

// Formato manual (no Intl) para que el servidor y el navegador generen el mismo texto.
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${day} de ${MONTHS[month - 1]} de ${year}`
}

export function readingMinutes(article, service) {
  const text = article.sections
    .flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.list ?? []),
      ...(section.steps ?? []).flat(),
      ...(section.signals ? service.signals : []),
    ])
    .join(' ')

  return Math.max(1, Math.round(text.split(/\s+/).length / 200))
}
