import { ArrowRight } from '@phosphor-icons/react';
import { CASE_STUDIES } from '../data/content';
import { LINKS } from '../data/links';

export default function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="py-24 bg-paper/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 id="results-title" className="heading-primary mb-4">Resultados que mueven la aguja</h2>
          <p className="text-muted text-body max-w-2xl mx-auto">
            Estudios de caso reales donde la estrategia y la tecnología se unieron para escalar negocios.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {CASE_STUDIES.map((r) => (
            <div key={r.title} className={`surface p-10 hover:shadow-2xl transition-all duration-500 border-b-8 ${r.borderClass}`}>
              <div className="text-5xl font-black text-accent mb-4 tracking-tighter">{r.metric}</div>
              <h3 className="text-2xl font-bold mb-4 text-ink">{r.title}</h3>
              <p className="text-muted dark:text-zinc-400 mb-8 text-sm leading-relaxed">{r.desc}</p>
              <div className="flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-bold uppercase tracking-widest bg-brand-soft dark:bg-brand/20 text-accent px-3 py-1.5 rounded-full border border-brand/10 dark:border-brand/30"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted text-lg mb-6">
            Descubre más historias de crecimiento, métricas y ecosistemas escalables en mi portafolio profesional.
          </p>
          <a href={LINKS.portfolio} target="_blank" rel="noopener" className="btn-primary inline-flex items-center gap-2">
            Ver más casos en el Portafolio (PDF) <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
