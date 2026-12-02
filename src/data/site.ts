export const SITE = 'https://softwaredelealtad.com';
export const DOMINIO = 'softwaredelealtad.com';
export const NOMBRE = 'Caja Abierta';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=softwaredelealtad.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/software-punto-de-venta/', label: 'Cobrar' },
  { href: '/software-de-facturacion-electronica/', label: 'Facturar' },
  { href: '/software-de-inventario/', label: 'Inventario' },
  { href: '/software-de-reservas/', label: 'Reservas' },
  { href: '/programa-de-lealtad-para-negocios/', label: 'Fidelizar' },
];

// Orden del libro = orden de las tareas. folio = firma de cada guía.
export const GUIAS = [
  { href: '/software-punto-de-venta/', tarea: 'Cobrar', t: 'Software punto de venta', folio: '0041', d: 'Corte de caja, formas de pago, tickets y permisos: qué revisar antes de firmar.' },
  { href: '/software-de-facturacion-electronica/', tarea: 'Facturar', t: 'Software de facturación electrónica', folio: '0042', d: 'Validez ante tu autoridad tributaria, notas de crédito y lo que pide tu contador.' },
  { href: '/software-de-inventario/', tarea: 'Inventario', t: 'Software de inventario', folio: '0043', d: 'Existencias, mínimos, conteos y recetas: cómo elegir sin comprar de más.' },
  { href: '/software-de-reservas/', tarea: 'Reservas', t: 'Software de reservas', folio: '0044', d: 'Agenda en línea, recordatorios, cancelaciones y anticipos.' },
  { href: '/programa-de-lealtad-para-negocios/', tarea: 'Fidelizar', t: 'Programa de lealtad', folio: '0045', d: 'Que el cliente vuelva: tarjeta en el celular, premio claro y a quién llamar.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
