import web from '../data/web.json';

export const NOM = 'Federació Catalana de Malalties Minoritàries';
export const SIGLA = 'FECAMM';
export const LEMA = 'Connectant persones, impulsant solucions.';
export const DESCRIPCIO =
  'Web de pràctiques, no oficial. Landing de prova per a la Federació Catalana de Malalties Minoritàries (FECAMM): més de 11.500 malalties minoritàries.';
export const WEB_OFICIAL = 'https://www.fecamm.org';

export const MENU = [
  { href: '/#inici', text: 'Inici' },
  { href: '/#qui-som', text: 'Qui som' },
  { href: '/#accio', text: 'Acció' },
  { href: '/#participa', text: 'Participa' },
  { href: '/#contacte', text: 'Contacte' },
];

export { web };

/** Long Catalan date, e.g. "15 de gener de 2026". */
export function dataLlarga(d: Date): string {
  return new Intl.DateTimeFormat('ca', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}
