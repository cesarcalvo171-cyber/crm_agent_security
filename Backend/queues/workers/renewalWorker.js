const { Worker } = require('bullmq');
const axios = require('axios');
const { getRedisConnection } = require('../../config/redis');
const { RENEWAL_QUEUE_NAME } = require('../renewalQueue');
const logger = require('../../utils/logger');

function createRenewalWorker(supabase) {
  const connection = getRedisConnection();

  const worker = new Worker(
    RENEWAL_QUEUE_NAME,
    async (job) => {
      const { campaign_id, campaign_name, days_before, recipients } = job.data;
      logger.info('WORKER', `Procesando Job #${job.id} para campaña "${campaign_name}" (ID: ${campaign_id})`);

      if (!recipients || recipients.length === 0) {
        logger.info('WORKER', `Campaña ${campaign_id} no tiene destinatarios. Abortando.`);
        await supabase
          .from('seg_renewal_campaigns')
          .update({ status: 'completed' })
          .eq('id', campaign_id);
        return { status: 'empty' };
      }

      const n8nWebhookUrl = process.env.N8N_RENEWAL_WEBHOOK_URL || 'http://localhost:5678/webhook/policy-renewal';

      try {
        // Enviar el batch completo a n8n
        logger.info('WORKER', `Enviando batch de ${recipients.length} destinatarios a n8n: ${n8nWebhookUrl}`);

        const response = await axios.post(n8nWebhookUrl, {
          campaign_id,
          campaign_name,
          days_before,
          recipients
        }, {
          timeout: 10000
        });

        logger.info('WORKER', `Respuesta exitosa de n8n: ${response.status}`);

        // Actualizar estado de la campaña en Supabase
        await supabase
          .from('seg_renewal_campaigns')
          .update({
            status: 'completed',
            total_sent: recipients.length
          })
          .eq('id', campaign_id);

        return { status: 'success', sentCount: recipients.length };
      } catch (err) {
        logger.error('WORKER', `Error al comunicar con n8n webhook: ${err.message}`);

        await supabase
          .from('seg_renewal_campaigns')
          .update({ status: 'failed' })
          .eq('id', campaign_id);

        throw err;
      }
    },
    {
      connection,
      concurrency: parseInt(process.env.RENEWAL_WORKER_CONCURRENCY || '2', 10)
    }
  );

  worker.on('completed', (job) => {
    logger.info('WORKER', `Job #${job.id} completado con éxito.`);
  });

  worker.on('failed', (job, err) => {
    logger.error('WORKER', `Job #${job.id} falló: ${err.message}`);
  });

  return worker;
}

module.exports = { createRenewalWorker };
