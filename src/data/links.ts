export const LINKS = {
  whatsappHero: 'https://wa.link/fkeh3i',
  whatsappContact: 'https://wa.link/1n1xti',
  linkedin: 'https://www.linkedin.com/in/isvara-rojas-romero-53a20a298/',
  portfolio: 'https://canva.link/isvara-rojas-romero',
} as const;

// El correo se arma en tiempo de ejecución para que no aparezca literal en el código
// y los rastreadores de spam que no ejecutan JavaScript no lo recojan.
const EMAIL_USER = 'isvararojas4';
const EMAIL_DOMAIN = 'gmail.com';
export const getEmail = () => `${EMAIL_USER}@${EMAIL_DOMAIN}`;

export const NAV_LINKS = [
  { href: '#services', label: 'Servicios' },
  { href: '#how', label: 'Proceso' },
  { href: '#results', label: 'Resultados' },
  { href: '#team', label: 'Equipo' },
] as const;

export const PILLAR_LINKS = [
  { href: '#about', label: '¿Quiénes somos?' },
  { href: '#services', label: '¿Qué hacemos?' },
  { href: '#how', label: '¿Cómo lo hacemos?' },
] as const;
