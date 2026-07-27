const express = require('express');
const router = express.Router();

module.exports = (supabase) => {
  // GET /api/seg/campaigns — Historial de campañas automáticas
  router.get('/campaigns', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit || '20', 10);
      const page = parseInt(req.query.page || '1', 10);
      const offset = (page - 1) * limit;

      const { data, count, error } = await supabase
        .from('seg_renewal_campaigns')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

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
