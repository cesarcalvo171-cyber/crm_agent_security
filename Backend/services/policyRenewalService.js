const logger = require('../utils/logger');

/**
 * Busca pólizas activas en Supabase que están a N días de su fecha de vencimiento.
 * Realiza JOIN con la tabla de clientes para obtener el número de WhatsApp.
 *
 * @param {import('@supabase/supabase-js').SupabaseClient} supabase
 * @param {number} daysBefore (30, 15, 7 o 1)
 */
async function getPoliciesExpiringIn(supabase, daysBefore) {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + daysBefore);
  const targetDateStr = targetDate.toISOString().split('T')[0];

  logger.info('POLICY_SERVICE', `Buscando pólizas con fecha_vencimiento = ${targetDateStr} (${daysBefore} días antes)`);

  const { data: polizas, error } = await supabase
    .from('polizas')
    .select(`
      id,
      numero_poliza,
      fecha_vencimiento,
      monto_prima,
      ramo_id,
      aseguradora,
      detalles,
      clientes!inner (
        id,
        nombre,
        whatsapp_number,
        telefono
      )
    `)
    .eq('fecha_vencimiento', targetDateStr)
    .is('deleted_at', null);

  if (error) {
    logger.error('POLICY_SERVICE', `Error al consultar pólizas por vencer: ${error.message}`);
    throw error;
  }

  // Filtrar y estructurar la lista de destinatarios
  const recipients = polizas
    .filter(p => p.clientes && (p.clientes.whatsapp_number || p.clientes.telefono))
    .map(p => {
      // Limpiar número si es necesario
      const rawPhone = p.clientes.whatsapp_number || p.clientes.telefono;
      const cleanPhone = rawPhone.replace(/\s+/g, '').replace(/-/g, '');

      return {
        poliza_id: p.id,
        policy_number: p.numero_poliza,
        client_name: p.clientes.nombre,
        whatsapp_number: cleanPhone,
        expiry_date: p.fecha_vencimiento,
        days_remaining: daysBefore,
        ramo: p.ramo_id || 'Generales',
        aseguradora: p.aseguradora || 'Seguros'
      };
    });

  logger.info('POLICY_SERVICE', `Se encontraron ${recipients.length} pólizas para el aviso de ${daysBefore} días.`);
  return recipients;
}

/**
 * Plantilla fija del mensaje de recordatorio de renovación
 */
function buildRenewalMessage(clientName, policyNumber, daysRemaining, expiryDate, ramo, aseguradora) {
  return `Hola ${clientName} 👋,

Te informamos que tu póliza *${policyNumber}* de ${ramo} con ${aseguradora} vence el *${expiryDate}*.

⏳ Te quedan *${daysRemaining} días* para renovarla.

Comunícate con tu agente corredor para evitar quedarte sin cobertura.

¡Gracias por confiar en nosotros! 🛡️
— AseguraCRM`;
}

module.exports = {
  getPoliciesExpiringIn,
  buildRenewalMessage
};
