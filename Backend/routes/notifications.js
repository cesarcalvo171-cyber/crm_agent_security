const express = require('express');
const router = express.Router();

module.exports = (supabase) => {
  // GET /api/seg/notifications — Log de mensajes individuales enviados
  router.get('/notifications', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit || '50', 10);
      const page = parseInt(req.query.page || '1', 10);
      const offset = (page - 1) * limit;
      const statusFilter = req.query.status;

      let query = supabase
        .from('seg_notifications_sent')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false });

      if (statusFilter && statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, count, error } = await query.range(offset, offset + limit - 1);

      if (error) throw error;

      return res.json({
        success: true,
        data,
        pagination: {
          total: count,
          page,
          limit,
          totalPages: Math.ceil(count / limit)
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
