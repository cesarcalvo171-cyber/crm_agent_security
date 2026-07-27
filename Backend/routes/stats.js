const express = require('express');
const router = express.Router();

module.exports = (supabase) => {
  // GET /api/seg/stats — Métricas KPI del Dashboard de WhatsApp
  router.get('/stats', async (req, res) => {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      // 1. Enviados hoy
      const { count: sentToday } = await supabase
        .from('seg_notifications_sent')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', `${todayStr}T00:00:00Z`);

      // 2. Entregados hoy
      const { count: deliveredToday } = await supabase
        .from('seg_notifications_sent')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', `${todayStr}T00:00:00Z`)
        .in('status', ['delivered', 'read']);

      // 3. Fallidos hoy
      const { count: failedToday } = await supabase
        .from('seg_notifications_sent')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', `${todayStr}T00:00:00Z`)
        .eq('status', 'failed');

      // 4. Pólizas próximas a vencer (30 días)
      const next30Days = new Date();
      next30Days.setDate(next30Days.getDate() + 30);
      const next30DaysStr = next30Days.toISOString().split('T')[0];

      const { count: expiringCount } = await supabase
        .from('polizas')
        .select('*', { count: 'exact', head: true })
        .gte('fecha_vencimiento', todayStr)
        .lte('fecha_vencimiento', next30DaysStr)
        .is('deleted_at', null);

      return res.json({
        success: true,
        data: {
          sentToday: sentToday || 0,
          deliveredToday: deliveredToday || 0,
          failedToday: failedToday || 0,
          expiringCount: expiringCount || 0,
          deliveryRate: sentToday ? ((deliveredToday / sentToday) * 100).toFixed(1) : '100.0'
        }
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: err.message
      });
    }
  });

  return router;
};
