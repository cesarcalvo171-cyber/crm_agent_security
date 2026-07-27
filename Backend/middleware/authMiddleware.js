const logger = require('../utils/logger');

function createAuthMiddleware(supabase) {
  return async function requireAuth(req, res, next) {
    // Permite bypass en desarrollo con ?dev=true si está habilitado
    if (process.env.ENABLE_DEV_BYPASS === 'true' && req.query.dev === 'true') {
      req.user = {
        id: 'dev-admin-user',
        email: 'dev@aseguracrm.com',
        role: 'admin'
      };
      return next();
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'No se proporcionó token de autorización.'
      });
    }

    const token = authHeader.split(' ')[1];
    try {
      const { data: { user }, error } = await supabase.auth.getUser(token);
      if (error || !user) {
        return res.status(401).json({
          success: false,
          error: 'Token inválido o expirado.'
        });
      }
      req.user = user;
      next();
    } catch (err) {
      logger.error('AUTH', `Error al verificar token JWT: ${err.message}`);
      return res.status(500).json({
        success: false,
        error: 'Error interno de autenticación.'
      });
    }
  };
}

module.exports = { createAuthMiddleware };
