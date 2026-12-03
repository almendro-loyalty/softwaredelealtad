// Libro de elección para restaurantes: renglones a revisar por tarea.
export const TAREAS: { k: string; n: string; g?: string; its: string[] }[] = [
  { k: 'cobrar', n: 'Comandar y cobrar', g: '/software-punto-de-venta/', its: [
    'Mesas en pantalla y comandas que llegan solas a cocina y a barra.',
    'Cuenta dividida por persona o por plato, sin rehacer la orden.',
    'Propina separada de la venta en el corte de caja.',
    'Corte de caja diario con el total por forma de pago.',
    'Que siga vendiendo sin internet y suba las ventas cuando vuelva la señal.',
    'Un usuario por mesero, con permisos para cancelar y descontar.',
  ] },
  { k: 'inventario', n: 'Inventario de cocina', g: '/software-de-inventario/', its: [
    'Recetas: que vender un plato descuente sus ingredientes.',
    'Mermas con motivo (se echó a perder, se cayó, cortesía) y quién las anotó.',
    'Alertas de mínimo por insumo.',
    'Costo por plato con el precio de la última compra.',
    'Conteo de cámara y bodega desde el celular.',
  ] },
  { k: 'reservas', n: 'Reservas y mesas', g: '/software-de-reservas/', its: [
    'Reservas por número de personas y por turno.',
    'Recordatorio automático al cliente antes de la reserva.',
    'Lista de espera para las noches llenas.',
    'Bloquear el salón o una zona para un evento.',
  ] },
  { k: 'facturar', n: 'Facturar', g: '/software-de-facturacion-electronica/', its: [
    'Que la factura electrónica sea válida ante la autoridad tributaria de tu país: pide ver una emitida.',
    'Facturar desde el ticket de la mesa, sin volver a escribir la venta.',
    'Cómo aparece la propina en la factura (confírmalo con tu contador).',
    'Notas de crédito y cancelaciones: cuántos pasos lleva cada una.',
    'Exportar lo que pide tu contador, en el formato que él usa.',
  ] },
  { k: 'fidelizar', n: 'Fidelizar', g: '/programa-de-lealtad-para-negocios/', its: [
    'Que la tarjeta viva en el celular del cliente, sin descargar ninguna app.',
    'Sellar con un toque, en caja, sin frenar la fila.',
    'Ver quién vuelve y quién dejó de venir.',
    'Mandar una notificación cuando quieres que vuelva.',
    'Un premio claro: cuántas visitas y qué gana.',
  ] },
];
// Ejemplo lleno: una fonda de 12 mesas (ejemplo) que hoy quiere resolver 3 tareas.
export const EJEMPLO = { nombre: 'Fonda de 12 mesas (ejemplo)', tareas: ['cobrar', 'inventario', 'fidelizar'] };
export function hoja(marcadas: string[]) {
  const ts = TAREAS.filter((t) => marcadas.includes(t.k));
  const n = ts.reduce((s, t) => s + t.its.length, 0);
  const texto = ts.map((t) => `${t.n.toUpperCase()}\n` + t.its.map((x) => `[ ] ${x}`).join('\n')).join('\n\n');
  return { ts, n, texto, fid: marcadas.includes('fidelizar') };
}
