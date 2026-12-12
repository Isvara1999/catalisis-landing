import { m } from 'motion/react';
import { SERVICES } from '../data/content';
import { SectionBadge } from './ui';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 bg-paper/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge>Servicios</SectionBadge>
          <h2 id="services-title" className="heading-primary mb-6">Core Capabilities</h2>
          <p className="text-muted max-w-2xl mx-auto text-body">
            Soluciones integrales para escalar negocios digitales con precisión técnica y visión estratégica.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s, i) => (
            <m.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="service-card group"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:rotate-6 bg-brand/10 text-accent">
                <s.icon className="w-8 h-8" />
              </div>
              <h3 className="heading-secondary mb-4 group-hover:text-accent transition-colors">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
