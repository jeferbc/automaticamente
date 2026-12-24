export const CONTACT_EMAIL = "hola@automaticamente.co";

export const ChatData = [
  { from: "client", text: "Hola, quiero agendar la revisión técnico-mecánica" },
  { from: "bot", text: "Con gusto. ¿Es para carro o moto, y qué día te sirve?" },
  { from: "client", text: "Carro, el viernes en la mañana" },
  { from: "bot", text: "Listo, viernes a las 9:00 a. m. Te envío un recordatorio el día antes." },
];

export const FeatureData = [
  { title: "Automatización inteligente", desc: "Conectamos tus herramientas de trabajo para crear flujos automáticos que eliminan las tareas repetitivas." },
  { title: "Conexión sin límites", desc: "Desde tu CRM hasta tus hojas de cálculo y bases de datos: toda la información fluye en un solo sistema." },
  { title: "Tiempo a tu favor", desc: "Recupera horas de tareas operativas y dedícalas a la visión de tu negocio." },
  { title: "Tecnología abierta y transparente", desc: "Trabajamos con n8n, una plataforma de código abierto, con el máximo control sobre tus datos." },
  { title: "Soporte de expertos a tu lado", desc: "Te acompañamos desde la consultoría inicial hasta la implementación completa." },
  { title: "Escalabilidad total", desc: "Desde pequeños negocios hasta grandes empresas: las automatizaciones crecen contigo." },
];

export const StepData = [
  { title: "Análisis", desc: "Analizamos tus procesos actuales para identificar las mejores oportunidades de automatización." },
  { title: "Diseño", desc: "Creamos flujos de trabajo eficientes y escalables que se adaptan a tus necesidades." },
  { title: "Implementación", desc: "Ponemos la solución en marcha con cuidado, sin interrumpir tus operaciones." },
  { title: "Optimización", desc: "Monitoreamos el rendimiento y ajustamos lo necesario para mejorar la eficiencia." },
];

export const PlanData = [
  {
    name: "Básico", price: "800", cta: "Comenzar con Básico",
    items: ["Hasta 3 automatizaciones simples", "5 aplicaciones integradas máximo", "Setup e implementación incluida", "Soporte por email", "Documentación básica", "1 sesión de capacitación"],
  },
  {
    name: "Profesional", price: "2,500", cta: "Comenzar con Profesional", featured: true,
    items: ["Hasta 8 automatizaciones complejas", "20 aplicaciones integradas", "APIs personalizadas incluidas", "Soporte vía WhatsApp", "Dashboard de monitoreo", "Capacitación avanzada", "3 meses de soporte incluido"],
  },
  {
    name: "Enterprise", price: "7,500", cta: "Contactar ventas",
    items: ["Automatizaciones ilimitadas", "Integraciones y APIs ilimitadas", "Infraestructura dedicada", "Soporte prioritario 24/7", "Consultor dedicado + equipo", "Desarrollo personalizado", "SLA 99.9% uptime"],
  },
];

export const FaqData = [
  { q: "¿Cuánto puedo ahorrar al automatizar mi negocio?", a: "Depende de tus procesos y del tiempo que hoy les dedicas. En la auditoría gratuita revisamos tu caso y te damos una estimación del ahorro y del retorno." },
  { q: "¿Cómo es el proceso de implementación?", a: "Trabajamos en cuatro fases: análisis, diseño, implementación y optimización. El plazo depende de la complejidad; lo definimos contigo antes de empezar." },
  { q: "¿Las automatizaciones pueden escalar con mi crecimiento?", a: "Sí. Puedes empezar con un proceso y agregar más con el tiempo. El plan Enterprise incluye infraestructura dedicada." },
  { q: "¿Qué control tengo sobre mis datos?", a: "n8n es de código abierto y se puede alojar en infraestructura privada, así decides dónde se guarda tu información." },
];
