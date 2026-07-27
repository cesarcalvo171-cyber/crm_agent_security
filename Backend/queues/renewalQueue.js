const { Queue } = require('bullmq');
const { getRedisConnection } = require('../config/redis');
const logger = require('../utils/logger');

const RENEWAL_QUEUE_NAME = process.env.RENEWAL_QUEUE_NAME || 'seguros-renewal-queue';

let renewalQueue = null;

function getRenewalQueue() {
  if (!renewalQueue) {
    const connection = getRedisConnection();
    renewalQueue = new Queue(RENEWAL_QUEUE_NAME, { connection });
    logger.info('QUEUE', `Cola BullMQ "${RENEWAL_QUEUE_NAME}" inicializada.`);
  }
  return renewalQueue;
}

module.exports = {
  getRenewalQueue,
  RENEWAL_QUEUE_NAME
};
