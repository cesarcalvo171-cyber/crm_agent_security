const cron = require('node-cron');
const logger = require('../utils/logger');
const { getPoliciesExpiringIn } = require('../services/policyRenewalService');
const { getRenewalQueue } = require('../queues/renewalQueue');

/**
 * Tarea principal del cron que detecta pólizas a vencer en 30, 15, 7 y 1 días.
 */
async function runPolicyRenewalCheck(supabase) {
  logger.info('CRON', 'Ejecutando escaneo diario de pólizas por vencer (1 mes antes)...');
  const intervals = [30];
  const queue = getRenewalQueue();

  for (const daysBefore of intervals) {
    try {
      const recipients = await getPoliciesExpiringIn(supabase, daysBefore);

      if (recipients.length > 0) {
        const todayStr = new Date().toISOString().split('T')[0];
        const campaignName = `Recordatorio ${daysBefore} días - ${todayStr}`;

        // 1. Crear registro de campaña en Supabase
        const { data: campaign, error } = await supabase
          .from('seg_renewal_campaigns')
          .insert({
            name: campaignName,
            trigger_date: todayStr,
            days_before: daysBefore,
            status: 'processing'
          })
          .select()
          .single();

        if (error) {
          logger.error('CRON', `Error al crear campaña en Supabase (${daysBefore} días): ${error.message}`);
          continue;
        }

        // 2. Encolar Job en BullMQ
        await queue.add('process-renewal-batch', {
          campaign_id: campaign.id,
          campaign_name: campaignName,
          days_before: daysBefore,
          recipients
        });

        logger.info('CRON', `Campaña "${campaignName}" creada y encolada con ${recipients.length} destinatarios.`);
      }
    } catch (err) {
      logger.error('CRON', `Error procesando intervalo de ${daysBefore} días: ${err.message}`);
    }
  }
}

/**
 * Inicializa la programación del cron (Por defecto a las 09:00 AM todos los días)
 */
function initPolicyRenewalCron(supabase) {
  // Todos los días a las 9:00 AM ('0 9 * * *')
  cron.schedule('0 9 * * *', () => {
    runPolicyRenewalCheck(supabase);
  });

  logger.info('CRON', 'Cron job de renovaciones programado (Todos los días a las 09:00 AM).');
}

module.exports = {
  initPolicyRenewalCron,
  runPolicyRenewalCheck
};
