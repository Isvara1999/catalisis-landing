import { Download, ArrowUpRight } from '@phosphor-icons/react';
import { TEAM_AREAS } from '../data/content';
import { LINKS } from '../data/links';

export default function Team() {
  return (
    <section id="team" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto surface rounded-2xl p-6 md:p-10 shadow-xl">
        <h2 className="heading-primary text-center mb-12">Liderazgo & Equipo</h2>

        <div className="mb-16">
          <div className="text-xs font-bold text-brand dark:text-brand-light uppercase tracking-widest mb-4 text-center md:text-left">
            Fundador & CEO
          </div>
          <div className="flex flex-col md:flex-row gap-10 items-center">
            <div className="w-56 h-56 rounded-2xl overflow-hidden border-4 border-brand shadow-xl flex-shrink-0 transition-transform duration-500">
              <picture>
                <source type="image/webp" srcSet="/isvara.webp" />
                <img
                  src="/isvara.jpg"
                  alt="Isvara Rojas Romero"
                  width={224}
                  height={224}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </picture>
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
                <a href={LINKS.linkedin} target="_blank" rel="noopener" className="text-brand hover:underline font-semibold flex items-center gap-1">
                  LinkedIn <ArrowUpRight className="w-4 h-4" />
                </a>
                <a href={LINKS.portfolio} target="_blank" rel="noopener" className="btn-primary flex items-center gap-2 px-6 py-3 text-sm">
                  <Download className="w-4 h-4" /> Descargar Portfolio PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold text-brand dark:text-brand-light uppercase tracking-widest mb-8 text-center">
            Nuestro Equipo Especializado
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {TEAM_AREAS.map((a) => (
              <div
                key={a.title}
                className={`surface-soft p-6 rounded-xl shadow-md border-l-4 ${a.borderClass} hover:bg-brand/5 transition-colors duration-300`}
              >
                <h3 className="font-bold text-brand dark:text-brand-light mb-2">{a.title}</h3>
                <p className="text-sm text-muted dark:text-zinc-400">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-muted text-center max-w-4xl mx-auto mt-10 text-body font-medium">
          Nuestro foco no es solo ejecutar, es <span className="text-brand">transferir la capacidad</span> para que tu equipo pueda sostener el crecimiento de forma autónoma.
        </p>
      </div>
    </section>
  );
}
