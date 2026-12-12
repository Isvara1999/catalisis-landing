import { m } from 'motion/react';
import { PROCESS_STEPS } from '../data/content';
import { SectionBadge } from './ui';

export default function Process() {
  return (
    <section id="how" aria-labelledby="how-title" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--color-brand)_0%,transparent_70%)]" />
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <SectionBadge>Metodología</SectionBadge>
          <h2 id="how-title" className="heading-primary mb-6">Nuestro Proceso Estratégico</h2>
          <p className="text-center text-muted dark:text-zinc-400 max-w-3xl mx-auto text-body">
            Mentalidad <span className="text-accent font-bold">AI-First</span> para acelerar procesos y maximizar la eficiencia en cada etapa.
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 z-0" aria-hidden="true">
            <svg className="w-full h-full overflow-visible">
              <m.path
                d="M 0 0 L 1000 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="8 8"
                className="text-accent/30"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {PROCESS_STEPS.map((item, i) => (
              <m.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group"
              >
                <div className="surface-soft p-8 rounded-[32px] shadow-lg border border-brand/5 hover:border-brand/20 transition-all duration-500 h-full flex flex-col items-center text-center group-hover:-translate-y-2 group-hover:shadow-2xl">
                  <div className="relative mb-6">
                    {/* El resplandor solo anima al pasar el cursor, en CSS: antes pulsaba siempre con JavaScript. */}
                    <div className="absolute inset-0 bg-brand/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity" />
                    <div className="w-16 h-16 bg-brand text-white rounded-2xl flex items-center justify-center relative z-10 shadow-xl transform group-hover:rotate-6 transition-transform duration-500">
                      <item.icon className="w-8 h-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-paper border-2 border-brand text-accent rounded-full flex items-center justify-center font-black text-xs shadow-md z-20">
                      {item.step}
                    </div>
                  </div>

                  <h3 className="font-bold text-xl mb-3 text-ink group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-sm text-muted dark:text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
