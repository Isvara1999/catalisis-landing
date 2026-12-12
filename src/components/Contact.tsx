import { LINKS, getEmail } from '../data/links';

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto surface rounded-3xl p-8 md:p-16 shadow-2xl text-center border-t-4 border-brand">
        <h2 id="contacto-title" className="heading-primary text-accent mb-4">¿Listo para escalar tu impacto?</h2>
        <p className="text-muted text-lg max-w-3xl mx-auto mb-10 text-body">
          Deja atrás la intuición y el marketing vacío. Construyamos un ecosistema digital predecible, automatizado y alineado con los valores de tu marca.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href={LINKS.whatsappContact} target="_blank" rel="noopener" className="btn-primary w-full sm:w-auto">
            Agendar Llamada Estratégica (WhatsApp)
          </a>
          <a href="#about" className="btn-outline w-full sm:w-auto text-accent border-brand hover:bg-brand hover:text-white">
            Conocer más sobre Catalisis
          </a>
        </div>
        <p className="text-xs mt-8 text-muted">
          También puedes escribirme a{' '}
          <a href={`mailto:${getEmail()}`} className="underline hover:no-underline">{getEmail()}</a>
        </p>
      </div>
    </section>
  );
}
