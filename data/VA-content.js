/**
 * CONTENIDO EDITABLE — Varela & Asociados (demo conceptual ficticia)
 * --------------------------------------------------------------------
 * Todo el texto y los datos de contacto viven acá, separados del diseño.
 * Para personalizar la demo, editá solo este archivo.
 */

export const site = {
  name: "Varela & Asociados",
  shortName: "Varela & Asociados",
  tagline: "Estudio jurídico",
  // Datos de contacto FICTICIOS — reemplazables.
  whatsapp: "5491123456789", // solo dígitos, formato internacional
  phoneDisplay: "+54 11 2345-6789",
  email: "contacto@varelaasociados.com.ar",
  address: "Av. Corrientes 1234, Piso 6 — CABA, Argentina",
  hours: "Lunes a viernes, 9:00 a 18:00 h",
  social: {
    linkedin: "#",
    instagram: "#",
  },
  whatsappMessage:
    "Hola, me gustaría solicitar una consulta legal con Varela & Asociados.",
};

export const nav = [
  { label: "Áreas", href: "#areas" },
  { label: "El estudio", href: "#estudio" },
  { label: "Equipo", href: "#equipo" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Estudio jurídico",
  title:
    "Asesoramiento legal claro, profesional y enfocado en proteger tus intereses.",
  subtitle:
    "En Varela & Asociados acompañamos a personas y empresas con soluciones jurídicas serias, estratégicas y personalizadas.",
  // CTA primario = formulario (más serio/reservado en legal). Secundario = ver áreas.
  primaryCta: "Solicitar consulta",
  secondaryCta: "Ver áreas de práctica",
  stats: [
    { value: "+20", label: "años de trayectoria" },
    { value: "+850", label: "casos acompañados" },
    { value: "24-48 h", label: "para tu primera respuesta" },
  ],
};

export const practiceAreas = {
  eyebrow: "Áreas de práctica",
  title: "Soluciones legales para cada situación",
  subtitle:
    "Asesoramiento integral para particulares y empresas, con un análisis serio y estratégico de cada caso.",
  items: [
    {
      icon: "Scale",
      title: "Derecho civil",
      description:
        "Contratos, daños, sucesiones y conflictos entre particulares con un enfoque resolutivo.",
    },
    {
      icon: "Briefcase",
      title: "Derecho laboral",
      description:
        "Reclamos, despidos, indemnizaciones y asesoramiento para trabajadores y empleadores.",
    },
    {
      icon: "Building2",
      title: "Derecho comercial",
      description:
        "Sociedades, contratos comerciales y conflictos entre empresas y socios.",
    },
    {
      icon: "Users",
      title: "Derecho familiar",
      description:
        "Divorcios, alimentos, régimen de comunicación y acuerdos con sensibilidad y firmeza.",
    },
    {
      icon: "ShieldAlert",
      title: "Accidentes y reclamos",
      description:
        "Accidentes de tránsito, laborales y reclamos por daños con acompañamiento integral.",
    },
    {
      icon: "Landmark",
      title: "Asesoramiento a empresas",
      description:
        "Prevención de conflictos, contratos y soporte legal continuo para tu operación.",
    },
  ],
};

/* Tira liviana de auto-identificación (distinta del grid de Áreas) */
export const commonCases = {
  eyebrow: "Casos frecuentes",
  title: "¿Te encontrás en alguna de estas situaciones?",
  subtitle:
    "Si te identificás con alguno de estos casos, una consulta a tiempo puede marcar la diferencia.",
  items: [
    "Te despidieron o te deben sueldos / indemnización",
    "Estás atravesando un divorcio o un conflicto familiar",
    "Te incumplieron un contrato o tenés una deuda",
    "Tuviste un accidente de tránsito o laboral",
    "Necesitás ordenar la parte legal de tu empresa",
    "No sabés si tu situación requiere intervención legal",
  ],
};

export const whyUs = {
  eyebrow: "Por qué elegirnos",
  title: "Una forma de trabajar que genera confianza",
  subtitle:
    "Menos promesas genéricas y más compromisos concretos. Esto es lo que podés esperar de nosotros.",
  items: [
    {
      icon: "MessageSquare",
      title: "Primera consulta orientativa",
      description:
        "Analizamos tu caso y te decimos con franqueza si conviene avanzar, antes de cualquier costo.",
    },
    {
      icon: "Clock",
      title: "Respuesta en 24–48 h hábiles",
      description:
        "No te dejamos esperando: recibís una primera respuesta dentro de las 48 horas hábiles.",
    },
    {
      icon: "UserCheck",
      title: "Un profesional a cargo de tu caso",
      description:
        "Te atiende y sigue tu caso siempre la misma persona del estudio, de principio a fin.",
    },
    {
      icon: "FileText",
      title: "Honorarios claros por escrito",
      description:
        "Te explicamos los pasos y los costos por escrito antes de empezar. Sin sorpresas.",
    },
    {
      icon: "Award",
      title: "Más de 20 años de ejercicio",
      description:
        "Trayectoria combinada en conflictos personales y empresariales de distinta complejidad.",
    },
    {
      icon: "Lock",
      title: "Confidencialidad absoluta",
      description:
        "Tu información se trata con reserva profesional total, en cada etapa.",
    },
  ],
};

export const about = {
  eyebrow: "Sobre el estudio",
  title: "Una mirada profesional, estratégica y humana",
  paragraphs: [
    "Trabajamos con una mirada profesional, estratégica y humana. Cada consulta es analizada con responsabilidad para ofrecer alternativas legales claras, realistas y adaptadas a cada situación.",
    "Creemos que el derecho debe entenderse. Por eso priorizamos la comunicación directa, el criterio y el acompañamiento, para que tomes decisiones informadas en cada etapa.",
  ],
  highlights: [
    "Enfoque preventivo y resolutivo",
    "Estrategias adaptadas a cada caso",
    "Trato directo con los profesionales del estudio",
  ],
  imageUrl:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80",
  imageAlt:
    "Profesionales del estudio en una reunión de trabajo",
};

export const team = {
  eyebrow: "El equipo",
  title: "Quiénes van a estar a cargo de tu caso",
  subtitle:
    "Trabajás directamente con los profesionales del estudio. Sin intermediarios ni respuestas impersonales.",
  members: [
    {
      name: "Dra. Lucía Varela",
      role: "Socia · Derecho civil y familiar",
      bio: "Más de 20 años en conflictos civiles y de familia, con foco en acuerdos y soluciones realistas.",
      credential: "Matrícula CPACF · UBA",
      imageUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato de la Dra. Lucía Varela, socia del estudio",
    },
    {
      name: "Dr. Martín Asís",
      role: "Socio · Derecho laboral y comercial",
      bio: "Especialista en reclamos laborales y asesoramiento a empresas, con enfoque preventivo.",
      credential: "Matrícula CPACF · UCA",
      imageUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato del Dr. Martín Asís, socio del estudio",
    },
  ],
};

export const process = {
  eyebrow: "Proceso de trabajo",
  title: "Cómo trabajamos tu caso",
  subtitle:
    "Un proceso ordenado y transparente, pensado para que sepas siempre en qué etapa estás.",
  steps: [
    {
      title: "Escuchamos tu consulta",
      description:
        "Conocemos tu situación en detalle, sin apuro y con total reserva.",
    },
    {
      title: "Analizamos la situación",
      description:
        "Estudiamos la documentación y el contexto legal de tu caso.",
    },
    {
      title: "Evaluamos alternativas",
      description:
        "Te presentamos los caminos posibles con sus pros y contras.",
    },
    {
      title: "Definimos una estrategia",
      description:
        "Diseñamos un plan de acción claro y adaptado a tu objetivo.",
    },
    {
      title: "Te acompañamos",
      description:
        "Estamos presentes durante todo el proceso hasta su resolución.",
    },
  ],
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Lo que solés querer saber antes de consultar",
  items: [
    {
      q: "¿La primera consulta tiene costo?",
      a: "La primera consulta es orientativa y nos permite entender tu situación. Te informamos con claridad cualquier costo antes de avanzar, sin sorpresas.",
    },
    {
      q: "¿Qué documentación necesito llevar?",
      a: "Depende del caso, pero en general conviene traer todo documento relacionado: contratos, recibos, notificaciones o comunicaciones. Si no estás seguro, escribinos y te orientamos.",
    },
    {
      q: "¿Atienden casos de empresas y particulares?",
      a: "Sí. Asesoramos tanto a personas como a empresas, con un enfoque adaptado a cada tipo de necesidad y nivel de complejidad.",
    },
    {
      q: "¿Puedo hacer una consulta online?",
      a: "Sí. Podés realizar tu consulta inicial de forma online por videollamada o WhatsApp, con la misma seriedad y confidencialidad que de manera presencial.",
    },
    {
      q: "¿Cómo sé si mi caso necesita intervención legal?",
      a: "Ante la duda, siempre conviene consultar. Una orientación temprana te permite conocer tus derechos y tomar decisiones a tiempo, incluso si finalmente no requiere acción legal.",
    },
  ],
};

export const finalCta = {
  eyebrow: "Próximo paso",
  title: "Contanos tu situación y te orientamos con claridad.",
  text: "Dejá tu consulta por el formulario y te respondemos dentro de las 48 horas hábiles, con la mayor reserva.",
  primaryButton: "Solicitar consulta",
  secondaryButton: "Consultar por WhatsApp",
};

export const contact = {
  eyebrow: "Contacto",
  title: "Contanos tu situación",
  subtitle:
    "Completá el formulario y te respondemos a la brevedad, con la mayor reserva. Si preferís, también podés escribirnos por WhatsApp.",
  formNote:
    "Al enviar este formulario aceptás ser contactado por el estudio. Tus datos se tratan de forma confidencial.",
};
