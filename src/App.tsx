import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CaretDown,
  List,
  X,
  Download,
  Star,
  RocketLaunch,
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
  Globe,
  Database,
  ArrowRight,
  ArrowUpRight,
  Sun,
  Moon,
  IconContext
} from '@phosphor-icons/react';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const portfolioUrl = "https://drive.google.com/file/d/1iof67Mvg0ELikC4p3rk2JfO7PId2-VD8/view?usp=sharing";
  const linkedinUrl = "https://www.linkedin.com/in/isvara-rojas-romero-53a20a298/";

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('theme-dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('theme-dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <IconContext.Provider value={{ weight: "thin" }}>
      <div className="min-h-screen transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed inset-x-0 top-4 z-[9999] w-[min(1180px,94vw)] mx-auto px-[18px] py-3 bg-paper-soft border border-black/12 rounded-[28px] backdrop-blur-[14px] saturate-[160%] shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2">
            <img
              src="https://tawaapukuntur.com/wp-content/uploads/2025/10/logotipo-cropped.svg"
              alt="Catalisis"
              className={`h-8 object-contain transition-all ${isDark ? 'brightness-0 invert' : ''}`}
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4 text-sm">
            <div className="relative group">
              <button className="inline-flex items-center gap-2 font-semibold opacity-90 hover:opacity-100 cursor-pointer">
                Pilares <CaretDown className="w-4 h-4" />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all rounded-xl surface absolute top-full left-0 mt-2 w-56 p-2 shadow-xl z-50">
                <a href="#about" className="block px-3 py-2 rounded-lg hover:bg-black/5">¿Quiénes somos?</a>
                <a href="#services" className="block px-3 py-2 rounded-lg hover:bg-black/5">¿Qué hacemos?</a>
                <a href="#how" className="block px-3 py-2 rounded-lg hover:bg-black/5">¿Cómo lo hacemos?</a>
              </div>
            </div>
            <a href="#services" className="font-semibold opacity-90 hover:opacity-100">Servicios</a>
            <a href="#how" className="font-semibold opacity-90 hover:opacity-100">Proceso</a>
            <a href="#results" className="font-semibold opacity-90 hover:opacity-100">Resultados</a>
            <a href="#team" className="font-semibold opacity-90 hover:opacity-100">Equipo</a>
            <a href="https://wa.link/fkeh3i" target="_blank" rel="noopener" className="btn-primary px-3 py-2 text-sm rounded-[18px]">Hablemos</a>

            <button
              onClick={toggleTheme}
              className="w-14 h-8 bg-[#DBDBDB] dark:bg-white/10 border border-black/12 rounded-full backdrop-blur-[8px] saturate-[140%] shadow-md relative flex items-center justify-center cursor-pointer transition-colors"
            >
              <motion.span
                animate={{ left: isDark ? 'calc(100% - 28px)' : '4px' }}
                className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white dark:bg-brand-light shadow-sm flex items-center justify-center"
              >
                {isDark ? <Moon className="w-3.5 h-3.5 text-white" /> : <Sun className="w-3.5 h-3.5 text-[#FF9100]" />}
              </motion.span>
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-14 h-8 bg-[#DBDBDB] dark:bg-white/10 border border-black/12 rounded-full backdrop-blur-[8px] saturate-[140%] shadow-md relative flex items-center justify-center cursor-pointer transition-colors"
            >
              <motion.span
                animate={{ left: isDark ? 'calc(100% - 28px)' : '4px' }}
                className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white dark:bg-brand-light shadow-sm flex items-center justify-center"
              >
                {isDark ? <Moon className="w-3.5 h-3.5 text-white" /> : <Sun className="w-3.5 h-3.5 text-[#FF9100]" />}
              </motion.span>
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl hover:bg-black/5"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed top-[80px] left-1/2 -translate-x-1/2 z-40 w-[min(92vw,640px)] rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-paper/90 border border-black/12 shadow-2xl p-4"
          >
            <div className="flex flex-col gap-3 font-semibold">
              <div className="rounded-2xl border border-black/12 bg-white dark:bg-paper overflow-hidden">
                <div className="px-5 py-3 border-b border-black/12">Pilares</div>
                <div className="p-2 flex flex-col gap-1">
                  <a href="#about" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-black/5">¿Quiénes somos?</a>
                  <a href="#services" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-black/5">¿Qué hacemos?</a>
                  <a href="#how" onClick={() => setIsMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-black/5">¿Cómo lo hacemos?</a>
                </div>
              </div>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5">Servicios</a>
              <a href="#how" onClick={() => setIsMenuOpen(false)} className="block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5">Proceso</a>
              <a href="#results" onClick={() => setIsMenuOpen(false)} className="block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5">Resultados</a>
              <a href="#team" onClick={() => setIsMenuOpen(false)} className="block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5">Equipo</a>
              <a href="#contacto" onClick={() => setIsMenuOpen(false)} className="block px-5 py-3 rounded-2xl border border-black/12 bg-white dark:bg-paper hover:bg-black/5">Hablemos</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header id="home" className="relative pt-40 pb-24 px-6 md:px-16 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-light/20 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center md:justify-start gap-3 mb-8"
          >
            <span className="px-4 py-2 rounded-full border border-brand/10 bg-paper/80 text-brand text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">GROWTH STUDIO PARA MARCAS CON PROPÓSITO</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-primary mb-8 text-ink"
          >
            Escalamos tu impacto. <span className="text-brand">Innovación y Growth</span> para negocios que transforman.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-body text-muted max-w-2xl mb-12 mx-auto md:mx-0"
          >
            Somos el partner estratégico que tu negocio necesita. Diseñamos ecosistemas de marketing digital (Growth), embudos de conversión y plataformas web orientadas a la rentabilidad, la sostenibilidad y el crecimiento a largo plazo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6"
          >
            <a href="https://wa.link/fkeh3i" target="_blank" rel="noopener" className="btn-primary w-full sm:w-auto group">
              Agendar Sesión de Diagnóstico
              <RocketLaunch className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>
            <a href="#results" className="btn-outline w-full sm:w-auto">Ver Casos de Éxito</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center md:justify-start gap-3 mt-8"
          >
            <span className="px-4 py-2 rounded-full border border-brand/10 bg-paper/80 text-brand text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">+10 PROYECTOS ESCALADOS</span>
            <span className="px-4 py-2 rounded-full border border-brand/10 bg-paper/80 text-brand text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">+1M VISTAS ORGÁNICAS</span>
            <span className="px-4 py-2 rounded-full border border-brand/10 bg-paper/80 text-brand text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">+4,000 LEADS GENERADOS</span>
          </motion.div>
        </div>

        {/* Hero Catalyst SVG - Refined */}
        <div className="absolute -right-[5%] bottom-0 w-[min(45vw,580px)] pointer-events-none opacity-40 hidden lg:block">
          <svg viewBox="0 0 800 600" className="w-full h-auto">
            <defs>
              <linearGradient id="violetGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4B13EF" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#4B13EF" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <g stroke="url(#violetGrad)" strokeWidth="1.5" fill="none">
              {[
                "M20,520 C240,420 340,360 520,320 640,300 720,280 760,260",
                "M20,460 C220,380 330,330 520,300 650,280 720,250 770,230",
                "M20,400 C200,350 320,310 520,280 660,260 730,230 780,210"
              ].map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: i * -2 }}
                />
              ))}
            </g>
          </svg>
        </div>
      </header>

      <main className="container mx-auto px-6 md:px-8">
        {/* About Section */}
        <section id="about" className="py-24 px-6 md:px-16">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand dark:text-brand-light text-xs font-bold uppercase tracking-widest mb-6">Nuestra Filosofía</div>
              <h2 className="heading-primary mb-8">Nuestra Filosofía</h2>
              <p className="text-body text-muted mb-8">
                En Catálisis, la tecnología es el medio, no el fin. Construimos sistemas digitales eficientes, automatizados y basados en datos, asegurando que cada línea de código y cada estrategia de marketing sumen al crecimiento regenerativo de tu negocio.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Innovación con Propósito", desc: "Detectamos oportunidades y diseñamos soluciones tecnológicas donde la eficiencia técnica sirva directamente al propósito de tu negocio.", icon: Lightbulb },
                  { title: "Growth & Data-Driven", desc: "Reemplazamos suposiciones por evidencia. Cada decisión de marketing, contenido o diseño web está respaldada por datos y métricas de rendimiento reales.", icon: ChartLineUp },
                  { title: "Regeneración Aplicada y Real", desc: "Impacto medible: somos aliados en proyectos de reforestación (+15,000 árboles nativos plantados), operamos con energías renovables y apoyamos la generación de alimentos. Ecosistemas que nutren, no solo extraen.", icon: Plant }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-paper/50 transition-colors">
                    <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-brand" />
                    </div>
                    <div>
                      <h4 className="font-bold text-ink mb-1">{item.title}</h4>
                      <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="surface p-3 rounded-[40px] shadow-2xl overflow-hidden group relative"
            >
              <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src="https://images.pexels.com/photos/17483868/pexels-photo-17483868.jpeg"
                alt="AI Strategy & Innovation"
                className="w-full h-full object-cover rounded-[32px] transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-paper/30">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand dark:text-brand-light text-xs font-bold uppercase tracking-widest mb-4">Servicios</div>
              <h2 className="heading-primary mb-6">Core Capabilities</h2>
              <p className="text-muted max-w-2xl mx-auto text-body">
                Soluciones integrales para escalar negocios digitales con precisión técnica y visión estratégica.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Desktop, title: "Web Architecture & UI/UX", desc: "Desarrollo de plataformas WordPress avanzadas y e-commerce (WooCommerce). Interfaces de alta velocidad diseñadas para la conversión.", color: "bg-brand/10 text-brand dark:text-brand-light" },
                { icon: FilmStrip, title: "Content Engine & Filmmaking", desc: "Producción audiovisual de alto impacto y estrategias de contenido disruptivas para redes sociales que atraen tráfico orgánico cualificado.", color: "bg-brand/10 text-brand dark:text-brand-light" },
                { icon: Funnel, title: "Estrategia de Growth & Embudos", desc: "Arquitectura de marketing digital. Automatización de ventas (ManyChat/Meta), cualificación de leads y estrategias Go-to-Market.", color: "bg-brand/10 text-brand dark:text-brand-light" },
                { icon: GraduationCap, title: "EdTech & Lanzamientos Digitales", desc: "Estrategia pedagógica y técnica para cursos online. Desde la ideación hasta el lanzamiento automatizado de productos high-ticket.", color: "bg-brand/10 text-brand dark:text-brand-light" },
                { icon: ChartBar, title: "Data Analysis & Automatización Interna", desc: "Dashboards en Power BI y automatización de procesos internos con IA para reducir tu carga operativa y permitir decisiones basadas en datos.", color: "bg-brand/10 text-brand dark:text-brand-light" }
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="service-card group"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-6 ${s.color}`}>
                    <s.icon className="w-8 h-8" />
                  </div>
                  <h3 className="heading-secondary mb-4 group-hover:text-brand transition-colors">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Section */}
        <section id="how" className="py-24 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand)_0%,transparent_70%)]" />
          </div>

          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand dark:text-brand-light text-xs font-bold uppercase tracking-widest mb-4">Metodología</div>
              <h2 className="heading-primary mb-6">Nuestro Proceso Estratégico</h2>
              <p className="text-center text-muted dark:text-zinc-400 max-w-3xl mx-auto text-body">
                Mentalidad <span className="text-brand dark:text-brand-light font-bold">AI-First</span> para acelerar procesos y maximizar la eficiencia en cada etapa.
              </p>
            </div>

            <div className="max-w-7xl mx-auto relative">
              {/* Desktop Animated Connector */}
              <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 z-0">
                <svg className="w-full h-full overflow-visible">
                  <motion.path
                    d="M 0 0 L 1000 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="8 8"
                    className="text-brand/30"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                </svg>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
                {[
                  { step: "01", title: "Análisis de Situación", desc: "Discovery profundo de tu ecosistema actual, Buyer Personas y objetivos.", icon: MagnifyingGlass },
                  { step: "02", title: "Diseño de Estrategia", desc: "Mapeo de embudos (Funnels), diseño UX/UI y definición de contenidos.", icon: Compass },
                  { step: "03", title: "Implementación Ágil", desc: "Desarrollo tecnológico (Web/React) y configuración de automatizaciones (ManyChat).", icon: Lightning },
                  { step: "04", title: "Lanzamiento & Venta", desc: "Ejecución de campañas, contenido estratégico y activación de sistemas.", icon: RocketLaunch },
                  { step: "05", title: "Optimización Data", desc: "Monitoreo constante y análisis de métricas para asegurar crecimiento sostenible.", icon: ChartLineUp }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="group"
                  >
                    <div className="surface-soft p-8 rounded-[32px] shadow-lg border border-brand/5 hover:border-brand/20 transition-all duration-500 h-full flex flex-col items-center text-center group-hover:-translate-y-2 group-hover:shadow-2xl">
                      <div className="relative mb-6">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute inset-0 bg-brand/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="w-16 h-16 bg-brand text-white rounded-2xl flex items-center justify-center relative z-10 shadow-xl transform group-hover:rotate-6 transition-transform duration-500">
                          <item.icon className="w-8 h-8" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-paper border-2 border-brand text-brand rounded-full flex items-center justify-center font-black text-xs shadow-md z-20">
                          {item.step}
                        </div>
                      </div>

                      <h3 className="font-bold text-xl mb-3 text-ink group-hover:text-brand transition-colors">{item.title}</h3>
                      <p className="text-sm text-muted dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>


          </div>
        </section>

        {/* Results Section */}
        <section id="results" className="py-24 bg-paper/30">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="heading-primary mb-4">Resultados que mueven la aguja</h2>
              <p className="text-muted text-body max-w-2xl mx-auto">Estudios de caso reales donde la estrategia y la tecnología se unieron para escalar negocios.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  title: "Mágico Ensueño (Eco-turismo)",
                  metric: "80.6K Vistas",
                  desc: "Optimización de funnel y contenido viral automatizado. +80.6K vistas orgánicas, +4,000 leads calificados vía ManyChat y 49% de CTR.",
                  tags: ["Funnel Engineering", "AI Content"],
                  color: "border-brand"
                },
                {
                  title: "Kintu (Bienestar y Nutrición)",
                  metric: "+1 Millón",
                  desc: "Crecimiento disruptivo sin inversión en pauta. +1 Millón de visualizaciones orgánicas, 63% de CTR global, y reducción de +20 hrs operativas.",
                  tags: ["Data Analysis", "Automation"],
                  color: "border-brand/40"
                },
                {
                  title: "Recicla.pe (CivicTech)",
                  metric: "UX & Behavior",
                  desc: "Estrategia de crecimiento, diseño UX y Behavior Change para gamificar la gestión de residuos urbanos. Tecnología aplicada a la regeneración.",
                  tags: ["EdTech", "Strategy"],
                  color: "border-brand/20"
                }
              ].map((r, i) => (
                <div key={i} className={`surface p-10 hover:shadow-2xl transition-all duration-500 border-b-8 ${r.color}`}>
                  <div className="text-5xl font-black text-brand dark:text-brand-light mb-4 tracking-tighter">{r.metric}</div>
                  <h3 className="text-2xl font-bold mb-4 text-ink">{r.title}</h3>
                  <p className="text-muted dark:text-zinc-400 mb-8 text-sm leading-relaxed">{r.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {r.tags.map((t, j) => (
                      <span key={j} className="text-[10px] font-bold uppercase tracking-widest bg-brand-soft dark:bg-brand/20 text-brand dark:text-brand-light px-3 py-1.5 rounded-full border border-brand/10 dark:border-brand/30">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <p className="text-muted text-lg mb-6">Descubre más historias de crecimiento, métricas y ecosistemas escalables en mi portafolio profesional.</p>
              <a href="https://canva.link/isvara-rojas-romero" target="_blank" rel="noopener" className="btn-primary inline-flex items-center gap-2">
                Ver más casos en el Portafolio (PDF) <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Differentials Section */}
        <section id="diferenciales" className="py-16 md:py-24">
          <h2 className="heading-primary text-center mb-12">Diferenciales</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Globe, label: "Visión integral", desc: "Ecosistemas completos, desde el clic hasta la venta.", color: "text-brand dark:text-brand-light" },
              { icon: Plant, label: "Impacto Sostenible", desc: "Negocios que devuelven valor al medioambiente (+15k árboles).", color: "text-brand dark:text-brand-light" },
              { icon: Lightning, label: "Innovación Ágil", desc: "Implementación rápida usando el mejor stack tecnológico.", color: "text-brand dark:text-brand-light" },
              { icon: Database, label: "Data-Driven", desc: "Decisiones basadas en métricas reales, no en intuición.", color: "text-brand dark:text-brand-light" }
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center justify-center gap-3 surface p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform text-center">
                <d.icon className={`w-10 h-10 ${d.color} mb-2`} />
                <h3 className="text-lg font-semibold">{d.label}</h3>
                <p className="text-sm text-muted">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto surface rounded-2xl p-6 md:p-10 shadow-xl">
            <h2 className="heading-primary text-center mb-12">Liderazgo & Equipo</h2>

            {/* Founder Section */}
            <div className="mb-16">
              <div className="text-xs font-bold text-brand dark:text-brand-light uppercase tracking-widest mb-4 text-center md:text-left">Fundador & CEO</div>
              <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="w-56 h-56 rounded-2xl overflow-hidden border-4 border-brand shadow-xl flex-shrink-0 transition-transform duration-500">
                  <img
                    src="https://media.licdn.com/dms/image/v2/D4E03AQHf3DdEeNbV4Q/profile-displayphoto-scale_400_400/B4EZw.f.H4H8Ag-/0/1770575096387?e=1777507200&v=beta&t=4mlFFlns-8If53Yw2Ym11JiAsrCTGg1825ZqjsAlcb0"
                    alt="Isvara Rojas Romero"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/isvara-ceo/400/600";
                    }}
                  />
                </div>
                <div className="text-muted text-body">
                  <h3 className="heading-secondary text-brand dark:text-brand-light mb-1">Isvara Rojas Romero</h3>
                  <p className="font-bold text-ink mb-3">Digital Product Designer & Growth Engineer</p>
                  <p className="mb-4 dark:text-zinc-300">
                    Con formación en Ingeniería en Innovación y Ambiental, Isvara fusiona el pensamiento sistémico con más de 10 años de experiencia digital. Lidera la estrategia de Catálisis, integrando diseño, automatización y marketing para escalar negocios B2B y B2C con impacto regenerativo.
                  </p>
                  <div className="p-4 bg-brand/5 border-l-4 border-brand rounded-r-lg mb-6">
                    <p className="text-sm font-semibold text-ink dark:text-zinc-200">
                      Detectamos oportunidades y diseñamos soluciones escalables donde la tecnología sirve al propósito del negocio.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-6">
                    <a href={linkedinUrl} target="_blank" rel="noopener" className="text-brand hover:underline font-semibold flex items-center gap-1">
                      LinkedIn <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a href="https://canva.link/isvara-rojas-romero" target="_blank" rel="noopener" className="btn-primary flex items-center gap-2 px-6 py-3 text-sm">
                      <Download className="w-4 h-4" /> Descargar Portfolio PDF
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section */}
            <div>
              <div className="text-xs font-bold text-brand dark:text-brand-light uppercase tracking-widest mb-8 text-center">Nuestro Equipo Especializado</div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="surface-soft p-6 rounded-xl shadow-md border-l-4 border-brand hover:bg-brand/5 transition-colors duration-300">
                  <h3 className="font-bold text-brand dark:text-brand-light mb-2">Data Analysis & Power BI</h3>
                  <p className="text-sm text-muted dark:text-zinc-400">Transformamos datos crudos en dashboards accionables basados en evidencia real.</p>
                </div>
                <div className="surface-soft p-6 rounded-xl shadow-md border-l-4 border-brand/60 hover:bg-brand/5 transition-colors duration-300">
                  <h3 className="font-bold text-brand dark:text-brand-light mb-2">Filmmakers & Audiovisual</h3>
                  <p className="text-sm text-muted dark:text-zinc-400">Producción audiovisual de alto impacto, desde Reels virales hasta videos cinematográficos.</p>
                </div>
                <div className="surface-soft p-6 rounded-xl shadow-md border-l-4 border-brand/40 hover:bg-brand/5 transition-colors duration-300">
                  <h3 className="font-bold text-brand dark:text-brand-light mb-2">EdTech & Online Courses</h3>
                  <p className="text-sm text-muted dark:text-zinc-400">Especialistas en pedagogía que arman tu academia online desde la idea hasta la venta automatizada.</p>
                </div>
                <div className="surface-soft p-6 rounded-xl shadow-md border-l-4 border-brand/20 hover:bg-brand/5 transition-colors duration-300">
                  <h3 className="font-bold text-brand dark:text-brand-light mb-2">Eventos & Logística</h3>
                  <p className="text-sm text-muted dark:text-zinc-400">Organización de eventos presenciales y digitales centrados en la experiencia del usuario (UX).</p>
                </div>
              </div>
            </div>

            <p className="text-muted text-center max-w-4xl mx-auto mt-10 text-body font-medium">
              Nuestro foco no es solo ejecutar, es <span className="text-brand">transferir la capacidad</span> para que tu equipo pueda sostener el crecimiento de forma autónoma.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto surface rounded-3xl p-8 md:p-16 shadow-2xl text-center border-t-4 border-brand">
            <h2 className="heading-primary text-brand mb-4">¿Listo para escalar tu impacto?</h2>
            <p className="text-muted text-lg max-w-3xl mx-auto mb-10 text-body">
              Deja atrás la intuición y el marketing vacío. Construyamos un ecosistema digital predecible, automatizado y alineado con los valores de tu marca.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <a href="https://wa.link/1n1xti" target="_blank" rel="noopener" className="btn-primary w-full sm:w-auto">Agendar Llamada Estratégica (WhatsApp)</a>
              <a href="#about" className="btn-outline w-full sm:w-auto text-brand border-brand hover:bg-brand hover:text-white">Conocer más sobre Catalisis</a>
            </div>
            <p className="text-xs mt-8 text-muted">
              También puedes escribirme a <a href="mailto:isvararojas4@gmail.com" className="underline hover:no-underline">isvararojas4@gmail.com</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-black/12 mt-12 bg-paper/50">
        <div className="container mx-auto px-6 text-center text-sm text-muted">
          <p>&copy; 2025 Catalisis. Todos los derechos reservados. | Diseñado con <span className="text-brand font-bold">propósito</span>.</p>
        </div>
      </footer>
    </div>
    </IconContext.Provider>
  );
}
