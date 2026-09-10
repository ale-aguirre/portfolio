export type Lang = 'en' | 'es'

export const translations = {
  en: {
    nav: {
      work: 'Work',
      stack: 'Stack',
      contact: 'Contact',
    },
    hero: {
      thesis: 'A prompt is a request, a check is a guarantee.',
      role: 'Full-stack developer building AI agents and the deterministic checks that keep them honest.',
      location: '· Argentina · Remote-first',
      ctaWork: 'View work',
      ctaContact: 'Get in touch',
    },
    projects: {
      sectionLabel: 'Case studies',
      sectionTitle: 'Problem, decision, result',
      problem: 'Problem',
      decision: 'Decision',
      result: 'Result',
      pendingAsset: 'Screenshot pending',
      moreWorkLabel: 'More work',
      items: {
        'job-hunter': {
          problem: 'The verifier called a submission confirmed just because the URL had changed. A live test found three applications marked CONFIRMED that were never actually sent, required fields still red, no CV attached, one of them was just a domain redirect.',
          decision: 'I rewrote verifySubmission to require explicit success text and the absence of error signals, a URL change alone is no longer enough.',
          result: 'The agent still runs daily on Task Scheduler, and now when it marks a submission confirmed, it means it.',
          metric: '3 false confirms caught in one live test',
        },
        'intent-gate': {
          problem: 'A job description with hidden instructions got the model to write ten years of Kubernetes into a CV summary. The system prompt did not stop it.',
          decision: 'I pulled that routing pattern into its own library. The LLM picks one domain from a closed set, and everything downstream comes from config it never sees, checked against a deterministic fact registry.',
          result: 'Published on npm as 0.1.0, with CI on Node 20 and 22.',
          metric: '25 tests',
        },
        docunify: {
          problem: 'Fumiscor merged with Famma Automotive and ended up with two certified quality systems running in parallel, IATF 16949 and ISO 9001, cross-checked by hand by one quality manager.',
          decision: 'A pipeline ingests both document trees, pairs equivalent procedures, and compares them section by section with RAG grounded in the real standards, at temperature 0.05 to favor reproducibility over creativity.',
          result: 'Demo approved by the quality manager. Still in beta, not billed yet, two real users have tried it.',
          metric: 'temperature 0.05',
        },
      },
      moreWorkItems: {
        forgix: 'Browser strategy game with AI-driven NPC dialogs, played by real people, not built to make money.',
        skuscribe: 'E-commerce listing SaaS, live but with zero payments, the first product I shipped solo end to end.',
        cortex: 'Multi-agent orchestration dashboard, runs locally, never made it to production.',
      },
    },
    stack: {
      label: 'Tech stack',
      title: 'What I work with',
    },
    contact: {
      label: 'Contact',
      title1: "Let's talk",
      title2: 'shop.',
      body: 'Looking for a technical conversation, about agents, RAG, or how to stop a validator from lying to you. Email me directly.',
      downloadCV: 'Download CV',
    },
  },

  es: {
    nav: {
      work: 'Proyectos',
      stack: 'Stack',
      contact: 'Contacto',
    },
    hero: {
      thesis: 'Un prompt es un pedido, un check es una garantía.',
      role: 'Desarrollador full-stack, construyo agentes IA y los checks determinísticos que los mantienen honestos.',
      location: '· Argentina · Remoto',
      ctaWork: 'Ver proyectos',
      ctaContact: 'Contacto',
    },
    projects: {
      sectionLabel: 'Casos',
      sectionTitle: 'Problema, decisión, resultado',
      problem: 'Problema',
      decision: 'Decisión',
      result: 'Resultado',
      pendingAsset: 'Captura pendiente',
      moreWorkLabel: 'Más trabajo',
      items: {
        'job-hunter': {
          problem: 'El verificador daba una postulación por confirmada solo porque la URL había cambiado. Un test en vivo encontró tres postulaciones marcadas CONFIRMED que nunca se habían enviado de verdad, con campos obligatorios en rojo y sin el CV adjunto, una era apenas un redirect de dominio.',
          decision: 'Reescribí verifySubmission para que exija texto de éxito explícito y la ausencia de señales de error, un cambio de URL solo ya no alcanza.',
          result: 'El agente sigue corriendo todos los días en Task Scheduler, y ahora cuando marca una postulación como confirmada, lo está de verdad.',
          metric: '3 confirmaciones falsas encontradas en un test en vivo',
        },
        'intent-gate': {
          problem: 'Una descripción de aviso con instrucciones escondidas logró que el modelo escribiera diez años de Kubernetes en el resumen del CV. El system prompt no lo frenó.',
          decision: 'Saqué ese patrón de ruteo a una librería aparte. El LLM elige un dominio de un conjunto cerrado, y todo lo que sigue sale de una config que el modelo nunca ve, validado contra un registro de hechos determinístico.',
          result: 'Publicada en npm como 0.1.0, con CI en Node 20 y 22.',
          metric: '25 tests',
        },
        docunify: {
          problem: 'Fumiscor se fusionó con Famma Automotive y quedó con dos sistemas de calidad certificados en paralelo, IATF 16949 e ISO 9001, cruzados a mano por un solo responsable de calidad.',
          decision: 'Un pipeline hace ingest de los dos árboles documentales, empareja los procedimientos equivalentes y los compara sección por sección con RAG sobre las normas reales, a temperature 0.05 para priorizar reproducibilidad sobre creatividad.',
          result: 'Demo aprobada por el responsable de calidad. Sigue en beta, sin cobrar todavía, dos usuarios reales ya lo probaron.',
          metric: 'temperature 0.05',
        },
      },
      moreWorkItems: {
        forgix: 'Juego de estrategia en browser con diálogos de NPC por IA, jugado por gente real, no genera ingresos.',
        skuscribe: 'SaaS de listings para e-commerce, funciona pero sin un solo pago, el primer producto que lancé solo de punta a punta.',
        cortex: 'Dashboard de orquestación multi-agente, corre local, nunca llegó a producción.',
      },
    },
    stack: {
      label: 'Stack técnico',
      title: 'Con qué trabajo',
    },
    contact: {
      label: 'Contacto',
      title1: 'Hablemos',
      title2: 'de código.',
      body: 'Busco una charla técnica, sobre agentes, RAG o cómo evitar que un validador te mienta. Escribime directo.',
      downloadCV: 'Descargar CV',
    },
  },
} as const
