import { DIFFERENTIALS } from '../data/content';

export default function Differentials() {
  return (
    <section id="diferenciales" aria-labelledby="diferenciales-title" className="py-16 md:py-24">
      <h2 id="diferenciales-title" className="heading-primary text-center mb-12">Diferenciales</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {DIFFERENTIALS.map((d) => (
          <div
            key={d.label}
            className="flex flex-col items-center justify-center gap-3 surface p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform text-center"
          >
            <d.icon className="w-10 h-10 text-accent mb-2" />
            <h3 className="text-lg font-semibold">{d.label}</h3>
            <p className="text-sm text-muted">{d.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
