import { links } from './links';

const currentRole = {
  title: 'Ingeniero de Inteligencia Artificial',
  organization: 'Banco Solidario',
  employmentType: 'Jornada completa',
  period: 'Diciembre de 2026 - actualidad',
  summary: 'Diseño sistemas de IA a escala empresarial en Banco Solidario.',
  details: [
    'Defino con el equipo de ingeniería la arquitectura y los lineamientos técnicos para llevar aplicaciones de IA a producción.',
    'Conecto agentes de IA con datos y servicios del banco mediante componentes reutilizables.',
  ],
} as const;

export const profile = {
  name: 'Roberto Villafuerte',
  siteName: 'Roberto Villafuerte',
  headline: 'AI Engineer',
  brandLabel: 'Tecnología desde Latinoamérica',
  location: 'Latinoamérica',
  currentRole,
  introduction:
    'Diseño y construyo sistemas de IA y datos, con énfasis en la arquitectura que los hace confiables, seguros y mantenibles.',
  positioning: {
    statement:
      'Construyo tecnología y comparto el proceso desde Latinoamérica.',
    detail:
      'Quiero contribuir a que desde Latinoamérica se creen más tecnologías y empresas de talla mundial. Comparto el trabajo real: proyectos, experimentos, decisiones y aprendizajes.',
    opportunities:
      'Profundidad técnica, trabajo útil y evidencia que se puede revisar.',
  },
  services: [
    {
      title: 'Arquitectura de sistemas de IA',
      detail:
        'Convierto requisitos de producto en servicios, flujos de datos, rutas de control y un plan de implementación que el equipo pueda ejecutar.',
    },
    {
      title: 'Fundamentos de datos',
      detail:
        'Diseño esquemas, modelos de acceso, trazabilidad y contratos de datos que sigan siendo útiles a medida que evoluciona el producto.',
    },
    {
      title: 'Del prototipo al sistema',
      detail:
        'Conecto modelos, recuperación de información, servicios backend, pruebas y flujos de trabajo humanos en un proceso que se puede operar.',
    },
  ],
  story: {
    title: 'Cómo llegué hasta aquí.',
    paragraphs: [
      'Crecí en Puyo, en la Amazonía ecuatoriana. Conocer la historia de Alan Turing despertó mi interés por las ciencias de la computación, un campo donde preguntas abstractas pueden convertirse en sistemas con efectos concretos.',
      'Una beca hizo posible que estudiara Ingeniería en Ciencias de la Computación en la Universidad San Francisco de Quito. Ahí, la curiosidad se convirtió en una disciplina para entender problemas y construir sistemas.',
      'Cuando apareció ChatGPT, quise entender cómo era posible construir sistemas así. Empecé por el aprendizaje automático y pronto me interesé más por todo lo que hace falta alrededor del modelo: datos, servicios, evaluación, confiabilidad y las decisiones de producto que articulan esas piezas.',
      'A lo largo del camino, trabajé en Estados Unidos mediante Work and Travel, trabajé de forma remota en análisis de datos y aprendizaje automático, ayudé a diseñar la arquitectura de datos de SaliHub y cursé un semestre de intercambio en University of Helsinki. En conjunto, esas experiencias ampliaron mi perspectiva técnica y mi idea de lo que podía construir.',
      'Ese recorrido da forma a mi misión: contribuir a crear tecnología y empresas desde Latinoamérica con alcance global. Hoy profundizo en AI Engineering y comparto lo que aprendo construyendo. El sector y el producto de una futura empresa siguen abiertos.',
    ],
    milestones: [
      { place: 'Puyo', detail: 'Turing y las primeras preguntas' },
      { place: 'USFQ', detail: 'Beca y ciencias de la computación' },
      {
        place: 'Experiencia',
        detail: 'Estados Unidos y trabajo remoto con datos',
      },
      {
        place: 'SaliHub',
        detail: 'Arquitectura de datos para una plataforma de salud',
      },
      { place: 'Helsinki', detail: 'Semestre de intercambio' },
      {
        place: 'Siguiente etapa',
        detail: 'AI Engineering y nuevos proyectos',
      },
    ],
  },
  pointOfView: {
    statement: 'Construir primero. Compartir lo aprendido.',
    detail:
      'La profundidad técnica y el trabajo útil son la base. Comparto decisiones, resultados y límites que otras personas puedan revisar.',
  },
  about: [
    'Construyo con IA y comparto lo que aprendo.',
    'Estoy profundizando en AI Engineering, con la ambición de crear tecnología y empresas desde Latinoamérica con alcance global.',
    'En Villa for Tech comparto explicaciones, recursos y proyectos para quienes quieren entender IA, practicar y avanzar profesionalmente. También hay espacio para la salsa, el chino y la vida fuera de la pantalla.',
    'Escribo principalmente en español, con materiales técnicos y algunas adaptaciones en inglés. El sector y el producto de una futura empresa siguen abiertos.',
  ],
  experience: [
    currentRole,
    {
      title: 'Ingeniero de IA',
      organization: 'COMPUMAX',
      period: 'Agosto de 2026 - diciembre de 2026',
      details: [
        'Definí flujos de datos y servicios backend para nuevos productos.',
        'Desarrollé integraciones para el chatbot de soporte y ayudé a revisar la arquitectura y el modelo de datos para la migración de un ERP.',
      ],
    },
    {
      title: 'Arquitecto de datos',
      organization: 'SaliHub',
      period: 'Febrero de 2026 - junio de 2026',
      resumeDetails: [
        'Diseñé la arquitectura de datos de una plataforma de salud preventiva en PostgreSQL sobre AWS, con acceso por rol y aislamiento entre organizaciones.',
        'Escribí migraciones SQL para auditoría, gestión de consentimientos y reportes.',
      ],
      details: [
        'Diseñé estructuras en PostgreSQL para una plataforma multitenant de salud preventiva, incluidas migraciones de esquema, políticas de control de acceso, auditabilidad, consentimiento y reportes.',
        'Incorporé verificaciones del estado de la base de datos e infraestructura inicial de pruebas, y desarrollé deduplicación que considera el origen de datos de salud provenientes de múltiples dispositivos.',
        'Traduje requisitos de producto, privacidad, consentimiento y reportes en esquemas, migraciones y documentación técnica.',
      ],
    },
    {
      title: 'Ingeniero de IA',
      organization: 'COMPUMAX',
      period: 'Diciembre de 2025 - febrero de 2026',
      resumeDetails: [
        'Construí un sistema de automatización de soporte con FastAPI, Chatwoot, Qdrant, PostgreSQL/pgvector, Redis y Docker Compose.',
        'Implementé recuperación de información, enrutamiento, escalamiento humano, registro de eventos y adaptadores internos, con una vía de contingencia de atención humana.',
      ],
      details: [
        'Construí un stack de automatización de soporte con FastAPI, Chatwoot, Qdrant, PostgreSQL/pgvector, Redis y Docker Compose.',
        'Implementé recuperación de información sobre material de soporte, enrutamiento por intención, escalamiento a una persona, una ruta de respaldo exclusivamente humana, registro de eventos y adaptadores para servicios internos.',
        'Diseñé el flujo de solicitudes alrededor de la recuperación de información, controles explícitos de contingencia y responsabilidad humana.',
      ],
    },
    {
      title: 'Pasante de Ingeniería de Aprendizaje Automático',
      organization: 'Datalysis Group',
      period: 'Febrero de 2025 - junio de 2025',
      resumeDetails: [
        'Desarrollé pipelines en Python y Mage para preparar datos, generar características, evaluar modelos, predecir, emitir alertas y exportar resultados.',
        'Integré ingesta y exportación con PostgreSQL, separé predicciones de métricas de evaluación y corregí esquemas, políticas de escritura y documentación.',
      ],
      details: [
        'Desarrollé componentes de pipelines en Python y Mage para preparación de datos, ingeniería de características, entrenamiento y evaluación de modelos, predicción, alertas y exportación.',
        'Trabajé en flujos de ingesta y exportación con PostgreSQL, manteniendo las predicciones y las métricas de evaluación como salidas separadas.',
        'Corregí unidades de evaluación, esquemas, políticas de escritura, exportadores duplicados y documentación de soporte.',
      ],
    },
  ],
  education: [
    {
      institution: 'Universidad San Francisco de Quito (USFQ)',
      program: 'Ingeniería en Ciencias de la Computación (BEng)',
      period: '2022 - 2026',
      detail:
        'Estudios de pregrado en ciencias de la computación e ingeniería de software con apoyo de una beca; actualmente curso el último año.',
    },
    {
      institution: 'University of Helsinki',
      program: 'Estudios de intercambio en Ciencia de Datos',
      period: 'Agosto - diciembre de 2025',
      detail:
        'Semestre de intercambio con un promedio de 4,83/5,0. Asignaturas de nivel de maestría: Engineering of ML Systems, Big Data Platforms, Trustworthy ML y Software Architectures.',
    },
  ],
  leadership: [
    {
      title: 'Coordinador',
      organization: 'AI Safety Ecuador',
      period: '2025',
    },
    {
      title: 'Profesor de programación competitiva',
      organization: 'USFQ Competitive Programming Club',
      period: '2025',
    },
  ],
  certifications: [
    {
      name: 'Technical AI Safety',
      issuer: 'BlueDot Impact',
      date: 'Enero de 2026',
    },
    {
      name: 'Machine Learning Specialization',
      issuer: 'IBM',
      date: 'Octubre de 2025',
    },
  ],
  honors: [
    {
      name: '2.º lugar, IEEEXtreme 18.0, Ecuador',
      issuer: 'IEEE',
      date: 'Octubre de 2024',
    },
  ],
  skills: [
    'Arquitectura de datos',
    'Ingeniería de aprendizaje automático',
    'Ingeniería de datos',
    'Arquitectura de software',
    'Diseño de bases de datos',
    'Aprendizaje automático',
    'IA generativa',
    'MLOps',
    'PostgreSQL',
    'Seguridad de bases de datos',
    'Desarrollo backend',
    'Computación en la nube',
    'Python',
    'SQL',
    'Docker',
  ],
  languages: [
    { name: 'Inglés', level: 'Dominio nativo o bilingüe' },
    { name: 'Español', level: 'Dominio nativo o bilingüe' },
    { name: 'Chino mandarín', level: 'Nivel HSK 2' },
  ],
  links,
  proof: [
    {
      label: 'Actual',
      value: currentRole.organization,
      detail: currentRole.title,
    },
    {
      label: 'Estudios internacionales',
      value: 'Semestre de intercambio',
      detail: 'University of Helsinki · 4,83/5,0',
    },
    {
      label: 'Hito de plataforma',
      value: 'SaliHub',
      detail: 'Arquitecto de datos · plataforma destacada en Forbes Ecuador',
    },
    {
      label: 'Reconocimiento',
      value: '2.º lugar en Ecuador',
      detail: 'IEEEXtreme 18.0 · IEEE',
    },
  ],
  lastVerified: '2026-12-20',
} as const;

export default profile;
