
import React from 'react';
import { ContentItem, ReelScript } from './types';
import { 
  BarChart3, 
  Globe2, 
  BrainCircuit, 
  Camera, 
  Target, 
  Zap, 
  Users, 
  Sparkles,
  Search,
  MessageSquare
} from 'lucide-react';

export const STRATEGY_PILLARS = [
  {
    title: "Propósito & Estrategia",
    icon: <Target className="w-5 h-5" />,
    desc: "No publicamos por publicar. Cada pieza de contenido resuelve un problema o educa sobre un mercado (ES/UAE)."
  },
  {
    title: "IA Real, No de Moda",
    icon: <BrainCircuit className="w-5 h-5" />,
    desc: "Mostramos cómo la IA optimiza presupuestos y mejora el CRO, sin tecnicismos vacíos."
  },
  {
    title: "Puente Cultural",
    icon: <Globe2 className="w-5 h-5" />,
    desc: "Conexión directa entre el dinamismo de Dubái y la creatividad de España."
  }
];

export const FREQUENCY = {
  reels: "3x semana (Martes, Jueves, Sábado)",
  carousels: "1x semana (Lunes)",
  stories: "Diario (5-7 slides: Educación, BTS, Encuestas)",
  posts: "1x semana (Viernes - Cultura/Mindset)"
};

export const REEL_SCRIPTS: ReelScript[] = [
  {
    id: 1,
    title: "El error de la 'IA Mágica'",
    hook: "¿Cansado de ver herramientas de IA que no sirven para nada en tu negocio?",
    body: "En Naolor no usamos IA por moda, la usamos para cruzar datos entre el mercado español y el de Emiratos. El secreto no es la herramienta, es la estrategia detrás.",
    cta: "Síguenos para ver IA aplicada de verdad.",
    visuals: "Primer plano hablando a cámara (humano), cortes rápidos de dashboards de datos reales."
  },
  {
    id: 2,
    title: "Marketing en Dubái vs España",
    hook: "Vender en Madrid no es igual que vender en Dubái, pero la estrategia es la misma.",
    body: "En UAE buscan velocidad y estatus. En España, cercanía y utilidad. Naolor une ambos mundos con performance y creatividad local.",
    cta: "Comenta 'MERCADOS' si quieres expandirte.",
    visuals: "Split screen: Vistas de la Gran Vía y Burj Khalifa. Tú en medio explicando las diferencias."
  },
  {
    id: 3,
    title: "Cómo ahorramos 10h a la semana",
    hook: "Este es el flujo de trabajo que usamos en Naolor para no quemarnos.",
    body: "Automatizamos la analítica, pero la dirección creativa es 100% humana. Te enseño cómo delegar lo aburrido a la IA.",
    cta: "Guarda este reel para tu equipo.",
    visuals: "Grabación de pantalla rápida de herramientas como Perplexity o Make.com fluyendo."
  },
  {
    id: 4,
    title: "UGC: Por qué lo necesitas hoy",
    hook: "La gente ya no confía en los anuncios que parecen anuncios.",
    body: "El contenido generado por el usuario convierte un 40% más. En Naolor dirigimos piezas que se ven reales, no perfectas.",
    cta: "¿Prefieres anuncios pulidos o resultados reales?",
    visuals: "Ejemplos de videos tipo selfie vs spots de televisión antiguos."
  },
  {
    id: 5,
    title: "Data-Driven pero con Alma",
    hook: "Los datos te dicen qué pasó, pero no por qué.",
    body: "Combinamos métricas de Meta Ads con psicología del consumidor. Si tus anuncios no emocionan, tus datos no subirán.",
    cta: "Link en bio para auditoría gratuita.",
    visuals: "Gráficos de Recharts moviéndose y una persona sonriendo al final."
  },
  {
    id: 6,
    title: "Tu web es tu peor vendedor",
    hook: "Si tu web tarda más de 3 segundos en cargar, estás perdiendo clientes en Dubái.",
    body: "Allí el 90% del tráfico es móvil y ultrarrápido. Optimizamos tu desarrollo web con enfoque en CRO extremo.",
    cta: "Escribe 'WEB' y revisamos la tuya.",
    visuals: "Demo de una web cargando lento vs la de Naolor volando."
  },
  {
    id: 7,
    title: "Humanizando la Tecnología",
    hook: "¿La IA nos va a quitar el trabajo?",
    body: "No, te lo va a quitar alguien que sepa usarla mejor que tú. En Naolor somos humanos potenciados por máquinas.",
    cta: "Únete a la nueva era del marketing.",
    visuals: "Tú tomando café mientras una IA genera un reporte en segundo plano."
  },
  {
    id: 8,
    title: "El secreto del High-Ticket en UAE",
    hook: "Cómo captar clientes en Emiratos desde España.",
    body: "Necesitas autoridad y una oferta clara. La IA nos ayuda a segmentar exactamente a quién buscamos en LinkedIn y Meta.",
    cta: "Comparte con alguien que quiera exportar.",
    visuals: "Mapa mundi con líneas conectando Madrid y Dubái."
  },
  {
    id: 9,
    title: "Creatividad vs Algoritmo",
    hook: "Deja de pelear con el algoritmo de Instagram.",
    body: "Dale lo que quiere: Retención. Y la retención se logra con utilidad humana, no con plantillas de Canva genéricas.",
    cta: "Mira nuestras historias para ver tips diarios.",
    visuals: "Borrando una plantilla fea de Canva y grabando un video natural."
  },
  {
    id: 10,
    title: "Naolor: ¿Por qué ahora?",
    hook: "El mercado cambió. La publicidad tradicional murió.",
    body: "Nacemos para unir estrategia y propósito. No solo vendemos, construimos legados digitales en dos continentes.",
    cta: "Bienvenido a Naolor.",
    visuals: "Montaje rápido de todo el equipo y clientes potenciales."
  }
];

export const CONTENT_CALENDAR: ContentItem[] = [
  {
    day: 1,
    title: "La visión de Naolor (Carrusel)",
    type: "Carousel",
    pillar: "Human",
    description: "Presentación oficial del concepto Estrategia + Propósito.",
    goal: "Autoridad y posicionamiento de marca.",
    steps: ["Slide 1: ¿Por qué Naolor?", "Slide 2: El puente ES-UAE.", "Slide 3: Nuestros 3 pilares.", "Slide 4: Quiénes somos."],
    script: "Texto Slide 1: El marketing no necesita más ruido, necesita más propósito. Naolor llega para conectar datos y creatividad."
  },
  {
    day: 2,
    title: "Error de IA Mágica (Reel)",
    type: "Reel",
    pillar: "AI",
    description: "Reel educativo sobre el uso real de la IA en marketing.",
    goal: "Educación y diferenciación.",
    steps: ["Hook visual fuerte", "Contraste entre 'Hype' y 'Realidad'", "Demostración de un workflow real", "CTA"],
    script: "Hook: ¿Cansado de ver herramientas de IA que no sirven para nada? El secreto no es la IA, es la estrategia."
  },
  {
    day: 3,
    title: "Storytelling: El Origen (Story)",
    type: "Story",
    pillar: "Human",
    description: "Cómo nació la idea de conectar España y Emiratos.",
    goal: "Conexión emocional.",
    steps: ["Slide 1: Foto antigua/proceso", "Slide 2: El 'Aha moment'", "Slide 3: Encuesta de interés en mercados."],
    script: "Texto: Todo empezó con una pregunta: ¿Por qué las marcas españolas no conquistan Dubái? Hoy Naolor es la respuesta."
  },
  {
    day: 4,
    title: "De 4k a 177k orgánico (Reel)",
    type: "Reel",
    pillar: "Data",
    description: "Caso de éxito: Viralización orgánica basada en retención.",
    goal: "Prueba social masiva.",
    steps: ["Mostrar gráfica de crecimiento real", "Revelar el secreto: La retención en los primeros 3s", "Cómo el algoritmo premió la interacción"],
    script: "Hook: Pasamos de 4k a 177k reproducciones sin gastar un euro en ads. Aquí te enseño cómo hackeamos la retención."
  },
  {
    day: 5,
    title: "El fin de las Cookies (Post)",
    type: "Post",
    pillar: "Utility",
    description: "Cómo sobrevivir a un mundo sin trackers de terceros (GA4).",
    goal: "Autoridad técnica.",
    steps: ["Explicar el cambio de privacidad", "Solución de Naolor: Datos de primera mano", "Pregunta: ¿Estás listo para el 2025?"],
    script: "Caption: Más allá de GA4: Sobrevivir a la era sin cookies requiere estrategia, no solo herramientas. Naolor te enseña cómo."
  },
  {
    day: 6,
    title: "ROAS 4.5x con Meta Ads (Reel)",
    type: "Reel",
    pillar: "Data",
    description: "Caso de éxito: Optimización de presupuestos en E-commerce.",
    goal: "Venta directa de servicios de Ads.",
    steps: ["Mostrar dashboard de Meta", "Explicar segmentación de alta intención", "Resultados finales: 12,500 conversiones"],
    script: "Hook: Deja de tirar dinero en Facebook Ads. Así escalamos este e-commerce a un ROAS de 4.5 estable."
  },
  {
    day: 7,
    title: "Core Web Vitals 2024 (Story)",
    type: "Story",
    pillar: "AI",
    description: "La importancia de la velocidad de carga para Google.",
    goal: "Venta de Desarrollo Web.",
    steps: ["Test de velocidad en vivo", "Explicar LCP y FID de forma simple", "CTA: Audito tu web gratis hoy."],
    script: "Hablando a cámara: Si tu web tarda más de 3 segundos, Google te odia. Aquí te explico qué son los Core Web Vitals."
  },
  {
    day: 8,
    title: "Era de la Autenticidad: Low-Fi (Carousel)",
    type: "Carousel",
    pillar: "Human",
    description: "Por qué el contenido 'real' le gana a la superproducción.",
    goal: "Educación de branding.",
    steps: ["Slide 1: ¿Producción cara vs Video Selfie?", "Slide 2: Los datos no mienten", "Slide 3: Cómo Naolor aplica el UGC."],
    script: "Slide 1: El contenido 'perfecto' ya no vende. Bienvenidos a la era de la autenticidad."
  },
  {
    day: 9,
    title: "Escalando Shopify para SaaS (Reel)",
    type: "Reel",
    pillar: "Utility",
    description: "Caso de éxito: De cero a escalado en menos de un año (Gloria Goods).",
    goal: "Posicionamiento en mercado Tech/SaaS.",
    steps: ["Mostrar antes y después", "Hitos clave del crecimiento", "Papel de la IA en el escalado"],
    script: "Hook: ¿Se puede escalar un SaaS en Shopify en menos de un año? Pregúntale a Gloria Goods. Así lo hicimos en Naolor."
  },
  {
    day: 10,
    title: "Estrategia vs Solo Ads (Post)",
    type: "Post",
    pillar: "Human",
    description: "Por qué los anuncios sin una estrategia detrás son solo gastos.",
    goal: "Mindset de negocio.",
    steps: ["Visual de un puzzle incompleto", "Texto sobre la unión de tecnología y propósito."],
    script: "Caption: Muchos venden clics. Nosotros vendemos crecimiento sostenible. Esa es la diferencia Naolor."
  },
  {
    day: 11,
    title: "Doblaje con IA para UAE (Reel)",
    type: "Reel",
    pillar: "AI",
    description: "Cómo adaptar contenido español al mercado árabe sin regrabar.",
    goal: "Demostración técnica de IA.",
    steps: ["Mostrar video en español", "Proceso con ElevenLabs", "Resultado final en inglés/árabe con Lipsync."],
    script: "Hook: ¿Quieres vender en Dubái sin hablar inglés? Mira cómo usamos la IA para internacionalizar tu marca."
  },
  {
    day: 12,
    title: "Auditoría en 60s (Carousel)",
    type: "Carousel",
    pillar: "Data",
    description: "Checklist de 5 puntos para saber si tu marketing está roto.",
    goal: "Lead Magnet.",
    steps: ["Check 1: ROAS", "Check 2: LCP", "Check 3: CTR", "Check 4: Conversión", "Slide Final: Escríbeme."],
    script: "Slide 1: Los 5 números que deciden si tu agencia te está engañando o no."
  },
  {
    day: 13,
    title: "El equipo detrás de los datos (Story)",
    type: "Story",
    pillar: "Human",
    description: "Presentación del equipo técnico y creativo.",
    goal: "Confianza.",
    steps: ["Video rápido de la oficina/remoto", "Mencionar roles (Data, IA, Creativo)", "Feedback de cliente real."],
    script: "Texto: No somos robots, somos estrategas que usan robots para que tú vendas más."
  },
  {
    day: 14,
    title: "Por qué fallan los lanzamientos (Reel)",
    type: "Reel",
    pillar: "Utility",
    description: "Análisis de errores comunes en expansión ES-UAE.",
    goal: "Autoridad.",
    steps: ["Error 1: Ignorar cultura local", "Error 2: Mala analítica", "Cómo Naolor soluciona esto."],
    script: "Hook: El 90% de las marcas españolas fallan al entrar en Dubái. Aquí te digo por qué y cómo evitarlo."
  },
  {
    day: 15,
    title: "Analítica Avanzada: No es magia (Post)",
    type: "Post",
    pillar: "Data",
    description: "Desmitificando los dashboards complejos.",
    goal: "Educación de cliente.",
    steps: ["Visual de un dashboard limpio", "Explicar que menos es más en los reportes."],
    script: "Caption: Un reporte de 50 páginas no sirve de nada si no sabes qué botón tocar mañana. En Naolor simplificamos la data."
  },
  {
    day: 16,
    title: "Automatizando con Make.com (Reel)",
    type: "Reel",
    pillar: "AI",
    description: "Workflow real de Naolor para captación de leads.",
    goal: "Demostrar eficiencia.",
    steps: ["Grabar pantalla de workflow", "Mostrar cómo el lead llega al móvil al instante", "Beneficio: Velocidad de respuesta."],
    script: "Hook: Así es como conectamos tus anuncios de Instagram con tu equipo de ventas en menos de 1 segundo."
  },
  {
    day: 17,
    title: "UGC Dubái vs Madrid (Carousel)",
    type: "Carousel",
    pillar: "Human",
    description: "Diferencias estéticas y de lenguaje entre ambos mercados.",
    goal: "Diferenciación cultural.",
    steps: ["Visual ES: Natural/Cercano", "Visual UAE: Dinámico/Estatus", "Conclusión: Adaptabilidad."],
    script: "Slide 1: ¿El mismo video para ambos mercados? Error. Así adaptamos la creatividad en Naolor."
  },
  {
    day: 18,
    title: "Tu web en 2025 (Story)",
    type: "Story",
    pillar: "Utility",
    description: "Tendencias de desarrollo web centrado en IA.",
    goal: "Venta de desarrollo.",
    steps: ["Predecir el futuro de las webs", "IA chatbots que venden de verdad", "Encuesta: ¿Tu web vende o solo informa?"],
    script: "Texto: En 2025, tu web dejará de ser un folleto para ser un agente de ventas con IA. ¿Estás preparado?"
  },
  {
    day: 19,
    title: "Cómo leemos a la competencia (Reel)",
    type: "Reel",
    pillar: "Data",
    description: "Uso de herramientas de espionaje ético con IA.",
    goal: "Curiosidad y autoridad.",
    steps: ["Herramientas de análisis de mercado", "Cómo vemos qué anuncios le funcionan a otros", "La ventaja Naolor."],
    script: "Hook: Te enseño cómo sabemos qué está vendiendo tu competencia antes de que ellos mismos lo sepan."
  },
  {
    day: 20,
    title: "Marketing con Propósito (Post)",
    type: "Post",
    pillar: "Human",
    description: "Valores de Naolor: Transparencia y resultados.",
    goal: "Cierre de confianza.",
    steps: ["Foto inspiradora", "Compromiso de Naolor con el cliente."],
    script: "Caption: No somos una agencia más. Somos tu partner estratégico. Si tú no creces, nosotros tampoco."
  },
  {
    day: 21,
    title: "Caso Real: Gloria Goods (Carousel)",
    type: "Carousel",
    pillar: "Utility",
    description: "Profundizando en el escalado de Shopify SaaS.",
    goal: "Educación de e-commerce.",
    steps: ["Paso 1: Auditoría inicial", "Paso 2: Optimización de carga", "Paso 3: Campañas dinámicas.", "Slide Final: Resultados."],
    script: "Slide 1: Cómo escalamos Gloria Goods de cero a resultados masivos en menos de un año."
  },
  {
    day: 22,
    title: "IA en Dirección Creativa (Reel)",
    type: "Reel",
    pillar: "AI",
    description: "Cómo Midjourney ayuda a Naolor a visualizar ideas rápido.",
    goal: "Venta de Dirección Creativa.",
    steps: ["De prompt a imagen espectacular", "Ahorro de costes en shooting previo", "Cómo esto beneficia al cliente."],
    script: "Hook: Así es como visualizamos el futuro de tu marca antes de gastar un euro en producción."
  },
  {
    day: 23,
    title: "Métricas que importan (Story)",
    type: "Story",
    pillar: "Data",
    description: "Diferencia entre métricas de vanidad y de negocio.",
    goal: "Educación.",
    steps: ["Likes vs Ventas", "Cance de marca vs ROAS", "Por qué Naolor mira el dinero en el banco."],
    script: "Texto: Los likes no pagan facturas. El ROAS y la retención de clientes sí. Hablemos claro."
  },
  {
    day: 24,
    title: "Publicidad en Dubái: Mitos (Reel)",
    type: "Reel",
    pillar: "Human",
    description: "Desmintiendo que necesitas millones para entrar en UAE.",
    goal: "Atraer PYMES/Startups.",
    steps: ["Mito 1: Es muy caro", "Realidad: Segmentación IA", "Oportunidad de nicho."],
    script: "Hook: ¿Crees que necesitas un millón para vender en Dubái? Te equivocas. Necesitas datos, no solo dinero."
  },
  {
    day: 25,
    title: "La revolución del Low-Fi (Post)",
    type: "Post",
    pillar: "Human",
    description: "Ensayo sobre la democratización de la atención.",
    goal: "Liderazgo de pensamiento.",
    steps: ["Imagen potente", "Texto profundo sobre la era de la autenticidad."],
    script: "Caption: En un mundo de filtros, la verdad es la mejor estrategia de marketing. Naolor: Creatividad con sentido."
  },
  {
    day: 26,
    title: "CRO: El arte de convertir (Reel)",
    type: "Reel",
    pillar: "Utility",
    description: "Cambios pequeños que suben un 20% la conversión.",
    goal: "Venta de servicios CRO.",
    steps: ["Botón A vs Botón B", "Copy de urgencia", "Prueba social en checkout."],
    script: "Hook: 3 cambios ridículamente simples en tu web que harán que tus ventas suban mañana mismo."
  },
  {
    day: 27,
    title: "IA en Analítica Avanzada (Carousel)",
    type: "Carousel",
    pillar: "AI",
    description: "Cómo predecir el comportamiento del usuario.",
    goal: "Venta de Tecnología.",
    steps: ["Análisis de patrones", "Predicción de abandono de carrito", "Retargeting inteligente."],
    script: "Slide 1: ¿Y si pudieras saber qué cliente va a comprar antes de que entre a tu web?"
  },
  {
    day: 28,
    title: "Especialista vs Generalista (Story)",
    type: "Story",
    pillar: "Human",
    description: "Por qué Naolor se enfoca en ES/UAE y no en todo el mundo.",
    goal: "Posicionamiento de nicho.",
    steps: ["Foco en conocimiento local", "El valor del 'Insider'", "Encuesta: ¿Prefieres un experto o alguien que hace de todo?"],
    script: "Texto: No somos expertos en todo. Somos los mejores conectando España y Emiratos. Esa es nuestra fuerza."
  },
  {
    day: 29,
    title: "Tu primera campaña con Naolor (Reel)",
    type: "Reel",
    pillar: "Utility",
    description: "Qué esperar al trabajar con nosotros.",
    goal: "Conversión final de leads.",
    steps: ["Paso 1: Briefing", "Paso 2: Estrategia IA", "Paso 3: Lanzamiento y Optimización."],
    script: "Hook: ¿Cómo es trabajar con Naolor? Te enseño el camino del primer mes de tu marca hacia el éxito global."
  },
  {
    day: 30,
    title: "El Futuro de Naolor (Post)",
    type: "Post",
    pillar: "Human",
    description: "Visión a largo plazo de la agencia.",
    goal: "Cierre de campaña mensual.",
    steps: ["Resumen de los 30 días", "Agradecimiento", "CTA final: Hablemos."],
    script: "Caption: 30 días, cientos de datos y un solo propósito: Tu crecimiento. Naolor solo acaba de empezar."
  }
];

export const AI_TOOLKIT = [
  { name: "Perplexity AI", use: "Investigación de mercado profunda y tendencias en tiempo real en UAE/ES.", cost: "Gratis/20$" },
  { name: "Make.com", use: "Automatización de leads desde Meta Ads a Notion/CRM sin tocar código.", cost: "Freemium" },
  { name: "ElevenLabs", use: "Doblaje de Reels de alta calidad si quieres probar contenido en inglés para Dubái.", cost: "Pago por uso" },
  { name: "Captions.ai", use: "Subtítulos dinámicos y corrección de mirada para que los Reels se vean PRO.", cost: "Suscripción" },
  { name: "Midjourney", use: "Dirección creativa y generación de assets visuales únicos para carruseles.", cost: "10$/mes" }
];
