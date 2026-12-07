import { m } from 'motion/react';
import { PILLARS } from '../data/content';
import { SectionBadge } from './ui';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <m.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <SectionBadge className="mb-6">Quiénes somos</SectionBadge>
          <h2 className="heading-primary mb-8">Nuestra Filosofía</h2>
          <p className="text-body text-muted mb-8">
            En Catálisis, la tecnología es el medio, no el fin. Construimos sistemas digitales eficientes, automatizados y basados en datos, asegurando que cada línea de código y cada estrategia de marketing sumen al crecimiento regenerativo de tu negocio.
          </p>
          <div className="space-y-6">
            {PILLARS.map((item) => (
              <div key={item.title} className="flex gap-4 p-4 rounded-2xl hover:bg-paper/50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-brand" />
                </div>
                <div>
                  <h3 className="font-bold text-ink mb-1">{item.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="surface p-3 rounded-[40px] shadow-2xl overflow-hidden group relative"
        >
          <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
          <picture>
            <source
              type="image/webp"
              srcSet="/filosofia-600.webp 600w, /filosofia.webp 900w"
              sizes="(min-width: 768px) 540px, 90vw"
            />
            <img
              src="/filosofia.jpg"
              alt="AI Strategy & Innovation"
              width={900}
              height={506}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-[32px] transition-transform duration-700 group-hover:scale-105"
            />
          </picture>
        </m.div>
      </div>
    </section>
  );
}
