// Tipo de un recargo del pedido según su motivo. Contabilidad lo usa así (misma regla en el back, services/recargosPedido.js):
// el delivery lo paga el cliente y sale igual (no suma); los demás recargos sí suman a "Te quedó".
const ES_DELIVERY = /del[iy][vb]|envio|domicili|motorizad|\bmrw\b|\bzoom\b|\btealca\b/;

export const MOTIVOS_RECARGO = { delivery: 'Delivery', bolsa: 'Bolsa de regalo' } as const;

export function tipoRecargo(motivo: string | null | undefined): 'delivery' | 'bolsa' | 'otro' | null {
  const m = String(motivo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  if (!m) return null;
  if (ES_DELIVERY.test(m)) return 'delivery';
  return m === 'bolsa de regalo' ? 'bolsa' : 'otro';
}
