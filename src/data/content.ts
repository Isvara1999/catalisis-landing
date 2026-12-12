import {
  Lightbulb,
  ChartLineUp,
  Plant,
  Desktop,
  FilmStrip,
  Funnel,
  GraduationCap,
  ChartBar,
  MagnifyingGlass,
  Compass,
  Lightning,
  RocketLaunch,
  Globe,
  Database,
  type Icon,
} from '@phosphor-icons/react';

export interface Pillar {
  title: string;
  desc: string;
  icon: Icon;
}

export interface Service {
  title: string;
  desc: string;
  icon: Icon;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
  icon: Icon;
}

export interface CaseStudy {
  title: string;
  metric: string;
  desc: string;
  tags: string[];
  borderClass: string;
}

export interface Differential {
  label: string;
  desc: string;
  icon: Icon;
}

export interface TeamArea {
  title: string;
  desc: string;
  borderClass: string;
}

export const SITE = {
  url: 'https://catalisis.netlify.app',
  name: 'Catálisis',
  description:
    'Agencia de crecimiento e innovación para marcas con propósito: estrategia, contenido, automatización y dashboards para tomar decisiones simples.',
  founder: 'Isvara Rojas Romero',
  founderRole: 'Digital Product Designer & Growth Engineer',
} as const;

export const HERO_DESCRIPTION =
  'Somos el partner estratégico que tu negocio necesita. Diseñamos ecosistemas de marketing digital (Growth), embudos de conversión y plataformas web orientadas a la rentabilidad, la sostenibilidad y el crecimiento a largo plazo.';

export const ABOUT_INTRO =
  'En Catálisis, la tecnología es el medio, no el fin. Construimos sistemas digitales eficientes, automatizados y basados en datos, asegurando que cada línea de código y cada estrategia de marketing sumen al crecimiento regenerativo de tu negocio.';

export const FOUNDER_BIO =
  'Con formación en Ingeniería en Innovación y Ambiental, Isvara fusiona el pensamiento sistémico con más de 10 años de experiencia digital. Lidera la estrategia de Catálisis, integrando diseño, automatización y marketing para escalar negocios B2B y B2C con impacto regenerativo.';

export const HERO_STATS = [
  '+10 PROYECTOS ESCALADOS',
  '+1M VISTAS ORGÁNICAS',
  '+4,000 LEADS GENERADOS',
] as const;

export const PILLARS: Pillar[] = [
  {
    title: 'Innovación con Propósito',
    desc: 'Detectamos oportunidades y diseñamos soluciones tecnológicas donde la eficiencia técnica sirva directamente al propósito de tu negocio.',
    icon: Lightbulb,
  },
  {
    title: 'Growth & Data-Driven',
    desc: 'Reemplazamos suposiciones por evidencia. Cada decisión de marketing, contenido o diseño web está respaldada por datos y métricas de rendimiento reales.',
    icon: ChartLineUp,
  },
  {
    title: 'Regeneración Aplicada y Real',
    desc: 'Impacto medible: somos aliados en proyectos de reforestación (+15,000 árboles nativos plantados), operamos con energías renovables y apoyamos la generación de alimentos. Ecosistemas que nutren, no solo extraen.',
    icon: Plant,
  },
];

export const SERVICES: Service[] = [
  {
    icon: Desktop,
    title: 'Web Architecture & UI/UX',
    desc: 'Desarrollo de plataformas WordPress avanzadas y e-commerce (WooCommerce). Interfaces de alta velocidad diseñadas para la conversión.',
  },
  {
    icon: FilmStrip,
    title: 'Content Engine & Filmmaking',
    desc: 'Producción audiovisual de alto impacto y estrategias de contenido disruptivas para redes sociales que atraen tráfico orgánico cualificado.',
  },
  {
    icon: Funnel,
    title: 'Estrategia de Growth & Embudos',
    desc: 'Arquitectura de marketing digital. Automatización de ventas (ManyChat/Meta), cualificación de leads y estrategias Go-to-Market.',
  },
  {
    icon: GraduationCap,
    title: 'EdTech & Lanzamientos Digitales',
    desc: 'Estrategia pedagógica y técnica para cursos online. Desde la ideación hasta el lanzamiento automatizado de productos high-ticket.',
  },
  {
    icon: ChartBar,
    title: 'Data Analysis & Automatización Interna',
    desc: 'Dashboards en Power BI y automatización de procesos internos con IA para reducir tu carga operativa y permitir decisiones basadas en datos.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { step: '01', title: 'Análisis de Situación', desc: 'Discovery profundo de tu ecosistema actual, Buyer Personas y objetivos.', icon: MagnifyingGlass },
  { step: '02', title: 'Diseño de Estrategia', desc: 'Mapeo de embudos (Funnels), diseño UX/UI y definición de contenidos.', icon: Compass },
  { step: '03', title: 'Implementación Ágil', desc: 'Desarrollo tecnológico (Web/React) y configuración de automatizaciones (ManyChat).', icon: Lightning },
  { step: '04', title: 'Lanzamiento & Venta', desc: 'Ejecución de campañas, contenido estratégico y activación de sistemas.', icon: RocketLaunch },
  { step: '05', title: 'Optimización Data', desc: 'Monitoreo constante y análisis de métricas para asegurar crecimiento sostenible.', icon: ChartLineUp },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Mágico Ensueño (Eco-turismo)',
    metric: '80.6K Vistas',
    desc: 'Optimización de funnel y contenido viral automatizado. +80.6K vistas orgánicas, +4,000 leads calificados vía ManyChat y 49% de CTR.',
    tags: ['Funnel Engineering', 'AI Content'],
    borderClass: 'border-brand',
  },
  {
    title: 'Kintu (Bienestar y Nutrición)',
    metric: '+1 Millón',
    desc: 'Crecimiento disruptivo sin inversión en pauta. +1 Millón de visualizaciones orgánicas, 63% de CTR global, y reducción de +20 hrs operativas.',
    tags: ['Data Analysis', 'Automation'],
    borderClass: 'border-brand/40',
  },
  {
    title: 'Recicla.pe (CivicTech)',
    metric: 'UX & Behavior',
    desc: 'Estrategia de crecimiento, diseño UX y Behavior Change para gamificar la gestión de residuos urbanos. Tecnología aplicada a la regeneración.',
    tags: ['EdTech', 'Strategy'],
    borderClass: 'border-brand/20',
  },
];

export const DIFFERENTIALS: Differential[] = [
  { icon: Globe, label: 'Visión integral', desc: 'Ecosistemas completos, desde el clic hasta la venta.' },
  { icon: Plant, label: 'Impacto Sostenible', desc: 'Negocios que devuelven valor al medioambiente (+15k árboles).' },
  { icon: Lightning, label: 'Innovación Ágil', desc: 'Implementación rápida usando el mejor stack tecnológico.' },
  { icon: Database, label: 'Data-Driven', desc: 'Decisiones basadas en métricas reales, no en intuición.' },
];

export const TEAM_AREAS: TeamArea[] = [
  {
    title: 'Data Analysis & Power BI',
    desc: 'Transformamos datos crudos en dashboards accionables basados en evidencia real.',
    borderClass: 'border-brand',
  },
  {
    title: 'Filmmakers & Audiovisual',
    desc: 'Producción audiovisual de alto impacto, desde Reels virales hasta videos cinematográficos.',
    borderClass: 'border-brand/60',
  },
  {
    title: 'EdTech & Online Courses',
    desc: 'Especialistas en pedagogía que arman tu academia online desde la idea hasta la venta automatizada.',
    borderClass: 'border-brand/40',
  },
  {
    title: 'Eventos & Logística',
    desc: 'Organización de eventos presenciales y digitales centrados en la experiencia del usuario (UX).',
    borderClass: 'border-brand/20',
  },
];
