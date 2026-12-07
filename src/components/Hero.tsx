import { motion } from 'motion/react';
import { RocketLaunch } from '@phosphor-icons/react';
import { LINKS } from '../data/links';
import { HERO_STATS } from '../data/content';
import { Pill } from './ui';

const CURVES = [
  'M20,520 C240,420 340,360 520,320 640,300 720,280 760,260',
  'M20,460 C220,380 330,330 520,300 650,280 720,250 770,230',
  'M20,400 C200,350 320,310 520,280 660,260 730,230 780,210',
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay },
});

export default function Hero() {
  return (
    <header id="home" className="relative pt-40 pb-24 px-6 md:px-16 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-light/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
        <motion.div {...fadeUp()} className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
          <Pill>GROWTH STUDIO PARA MARCAS CON PROPÓSITO</Pill>
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} className="heading-primary mb-8 text-ink">
          Escalamos tu impacto. <span className="text-brand">Innovación y Growth</span> para negocios que transforman.
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="text-body text-muted max-w-2xl mb-12 mx-auto md:mx-0">
          Somos el partner estratégico que tu negocio necesita. Diseñamos ecosistemas de marketing digital (Growth), embudos de conversión y plataformas web orientadas a la rentabilidad, la sostenibilidad y el crecimiento a largo plazo.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-6">
          <a href={LINKS.whatsappHero} target="_blank" rel="noopener" className="btn-primary w-full sm:w-auto group">
            Agendar Sesión de Diagnóstico
            <RocketLaunch className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
          </a>
          <a href="#results" className="btn-outline w-full sm:w-auto">Ver Casos de Éxito</a>
        </motion.div>

        <motion.div {...fadeUp(0.4)} className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
          {HERO_STATS.map((s) => (
            <Pill key={s}>{s}</Pill>
          ))}
        </motion.div>
      </div>

      <div className="absolute -right-[5%] bottom-0 w-[min(45vw,580px)] pointer-events-none opacity-40 hidden lg:block" aria-hidden="true">
        <svg viewBox="0 0 800 600" className="w-full h-auto">
          <defs>
            <linearGradient id="violetGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4B13EF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#4B13EF" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <g stroke="url(#violetGrad)" strokeWidth="1.5" fill="none">
            {CURVES.map((d, i) => (
              <motion.path
                key={d}
                d={d}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: i * -2 }}
              />
            ))}
          </g>
        </svg>
      </div>
    </header>
  );
}
