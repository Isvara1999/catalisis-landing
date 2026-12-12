import { describe, it, expect } from 'vitest';
import { buildJsonLd, buildLlmsFull } from './seo';
import { CASE_STUDIES, PROCESS_STEPS, SERVICES } from './data/content';
import { getEmail } from './data/links';

describe('datos estructurados (JSON-LD)', () => {
  const graph = buildJsonLd()['@graph'];
  const org = graph.find((n) => n['@type'] === 'Organization') as Record<string, any>;

  it('incluye Organization, Person, WebSite y WebPage', () => {
    expect(graph.map((n) => n['@type']).sort()).toEqual(['Organization', 'Person', 'WebPage', 'WebSite']);
  });

  it('publica un Offer por cada servicio visible en la página', () => {
    expect(org.makesOffer).toHaveLength(SERVICES.length);
    expect(org.makesOffer.map((o: any) => o.itemOffered.name)).toEqual(SERVICES.map((s) => s.title));
  });

  it('el JSON es serializable y no expone el correo', () => {
    const json = JSON.stringify(buildJsonLd());
    expect(() => JSON.parse(json)).not.toThrow();
    expect(json).not.toContain(getEmail());
  });

  it('los nodos se referencian con @id existentes', () => {
    const ids = new Set(graph.map((n) => n['@id']));
    expect(ids.has((org.founder as { '@id': string })['@id'])).toBe(true);
  });
});

describe('llms-full.txt', () => {
  const text = buildLlmsFull();

  it('contiene servicios, pasos del proceso y casos de estudio', () => {
    SERVICES.forEach((s) => expect(text).toContain(s.title));
    PROCESS_STEPS.forEach((s) => expect(text).toContain(s.title));
    CASE_STUDIES.forEach((c) => expect(text).toContain(c.title));
  });

  it('aclara que las cifras son reportadas por la agencia', () => {
    expect(text).toMatch(/no se han verificado de forma independiente/);
  });

  it('no incluye el correo electrónico', () => {
    expect(text).not.toContain(getEmail());
  });
});
