const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');

module.exports = (supabase) => {
  // POST /api/seg/webhooks/delivery — Callback desde n8n para actualizar entrega
  router.post('/webhooks/delivery', async (req, res) => {
    try {
      const { external_id, status, failed_reason } = req.body;

      if (!external_id || !status) {
        return res.status(400).json({ success: false, error: 'Parámetros insuficientes' });
      }

      logger.info('WEBHOOK', `Actualizando estado de entrega para message_id: ${external_id} -> ${status}`);

      const updateData = { status };
      if (status === 'delivered' || status === 'read') {
        updateData.delivered_at = new Date().toISOString();
      }
      if (failed_reason) {
        updateData.failed_reason = failed_reason;
      }

      const { error } = await supabase
        .from('seg_notifications_sent')
        .update(updateData)
        .eq('external_id', external_id);

      if (error) throw error;

      return res.json({ success: true });
    } catch (err) {
      logger.error('WEBHOOK', `Error procesando callback de entrega: ${err.message}`);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  return router;
};
