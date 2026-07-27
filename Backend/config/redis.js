const Redis = require('ioredis');
const logger = require('../utils/logger');

let redisClient = null;

function getRedisConnection() {
  if (!redisClient) {
    redisClient = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      maxRetriesPerRequest: null,
      enableReadyCheck: false
    });

    redisClient.on('connect', () => {
      logger.info('REDIS', 'Conectado exitosamente a Redis');
    });

    redisClient.on('error', (err) => {
      logger.error('REDIS', `Error de conexión en Redis: ${err.message}`);
    });
  }
  return redisClient;
}

module.exports = { getRedisConnection };
