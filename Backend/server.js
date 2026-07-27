require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const logger = require('./utils/logger');
const { createAuthMiddleware } = require('./middleware/authMiddleware');
const { initPolicyRenewalCron, runPolicyRenewalCheck } = require('./jobs/policyRenewalJob');
const { createRenewalWorker } = require('./queues/workers/renewalWorker');

// Rutas
const statsRoutes = require('./routes/stats');
const campaignsRoutes = require('./routes/campaigns');
const notificationsRoutes = require('./routes/notifications');
const webhookRoutes = require('./routes/webhook');

const app = express();
const PORT = process.env.PORT || 5001;

// Configuración de Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  logger.error('SERVER', 'Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Middlewares Globales
app.use(cors({ origin: '*' }));
app.use(express.json());

const requireAuth = createAuthMiddleware(supabase);

// Ruta de Healthcheck
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'CMR_AGENT_SEGURITY_BACKEND',
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

// Endpoint para forzar ejecución manual del cron (útil para pruebas en dev)
app.post('/api/seg/cron/trigger-manual', requireAuth, async (req, res) => {
  try {
    logger.info('SERVER', 'Disparo manual del cron de renovaciones ejecutado por admin.');
    runPolicyRenewalCheck(supabase);
    res.json({ success: true, message: 'Cron job ejecutado manualmente en segundo plano.' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Rutas API de Seguros (con Middleware de Auth)
app.use('/api/seg', requireAuth, statsRoutes(supabase));
app.use('/api/seg', requireAuth, campaignsRoutes(supabase));
app.use('/api/seg', requireAuth, notificationsRoutes(supabase));
app.use('/api/seg', webhookRoutes(supabase)); // Webhook público para n8n callbacks

// Inicializar Worker y Cron Job
let renewalWorker = null;

app.listen(PORT, () => {
  logger.info('SERVER', `🚀 Backend CMR Seguros corriendo en el puerto ${PORT}`);
  
  // Iniciar Worker de BullMQ
  try {
    renewalWorker = createRenewalWorker(supabase);
    logger.info('SERVER', 'Worker BullMQ de renovaciones iniciado.');
  } catch (err) {
    logger.error('SERVER', `No se pudo iniciar el Worker BullMQ (¿Redis corriendo?): ${err.message}`);
  }

  // Iniciar Cron Job
  initPolicyRenewalCron(supabase);
});
