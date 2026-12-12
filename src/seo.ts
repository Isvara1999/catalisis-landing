// Datos para buscadores y modelos de lenguaje (GEO). Se generan desde los mismos datos
// que muestra la página (src/data/content.ts), así el contenido visible y el legible por
// máquinas no pueden desincronizarse. Los usa scripts/prerender.mjs durante el build.
import {
  ABOUT_INTRO,
  CASE_STUDIES,
  DIFFERENTIALS,
  FOUNDER_BIO,
  HERO_DESCRIPTION,
  PILLARS,
  PROCESS_STEPS,
  SERVICES,
  SITE,
  TEAM_AREAS,
} from './data/content';
import { LINKS } from './data/links';

const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/#isvara`;
const WEBSITE_ID = `${SITE.url}/#website`;

/** JSON-LD (schema.org) de la página. No incluye el correo, para no exponerlo en el HTML estático. */
export function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/logotipo.svg`,
        description: SITE.description,
        founder: { '@id': PERSON_ID },
        sameAs: [LINKS.linkedin],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          url: LINKS.whatsappContact,
          availableLanguage: 'es',
        },
        makesOffer: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.desc,
            provider: { '@id': ORG_ID },
          },
        })),
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE.founder,
        jobTitle: SITE.founderRole,
        description: FOUNDER_BIO,
        worksFor: { '@id': ORG_ID },
        url: 'https://github.com/Isvara1999',
        sameAs: [LINKS.linkedin, 'https://github.com/Isvara1999'],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: 'es',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE.url}/#webpage`,
        url: `${SITE.url}/`,
        name: `${SITE.name} – Agencia de Crecimiento & Innovación`,
        description: SITE.description,
        inLanguage: 'es',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        primaryImageOfPage: `${SITE.url}/og.png`,
      },
    ],
  };
}

/** Versión completa en Markdown para lectores automáticos (se publica como /llms-full.txt). */
export function buildLlmsFull(): string {
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(`# ${SITE.name}`, '', `> ${SITE.description}`, '');
  push(
    `Sitio: ${SITE.url}/ · Idioma: español · Fundadora: ${SITE.founder} (${SITE.founderRole}).`,
    '',
    '## Qué es Catálisis',
    '',
    HERO_DESCRIPTION,
    '',
    '## Filosofía',
    '',
    ABOUT_INTRO,
    '',
  );
  PILLARS.forEach((p) => push(`- **${p.title}.** ${p.desc}`));

  push('', '## Servicios', '');
  SERVICES.forEach((s) => push(`### ${s.title}`, '', s.desc, ''));

  push('## Proceso', '');
  PROCESS_STEPS.forEach((s) => push(`${Number(s.step)}. **${s.title}.** ${s.desc}`));

  push(
    '',
    '## Casos de estudio',
    '',
    'Las cifras las reporta la propia agencia y no se han verificado de forma independiente.',
    '',
  );
  CASE_STUDIES.forEach((c) => push(`### ${c.title}`, '', `Resultado destacado: ${c.metric}. ${c.desc}`, `Etiquetas: ${c.tags.join(', ')}.`, ''));

  push('## Diferenciales', '');
  DIFFERENTIALS.forEach((d) => push(`- **${d.label}.** ${d.desc}`));

  push('', '## Liderazgo y equipo', '', `**${SITE.founder}**, ${SITE.founderRole}. ${FOUNDER_BIO}`, '', 'Áreas del equipo:', '');
  TEAM_AREAS.forEach((t) => push(`- **${t.title}.** ${t.desc}`));

  push(
    '',
    '## Contacto y enlaces',
    '',
    `- Agendar una llamada estratégica (WhatsApp): ${LINKS.whatsappContact}`,
    `- Agendar una sesión de diagnóstico (WhatsApp): ${LINKS.whatsappHero}`,
    `- LinkedIn de ${SITE.founder}: ${LINKS.linkedin}`,
    `- Portafolio (PDF): ${LINKS.portfolio}`,
    '- Código fuente de esta landing: https://github.com/Isvara1999/catalisis-landing',
    '',
  );

  return lines.join('\n');
}
