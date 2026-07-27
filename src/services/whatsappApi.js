const BACKEND_URL = 'http://localhost:5001/api/seg';

export const fetchWhatsAppStats = async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/stats?dev=true`);
    if (!res.ok) throw new Error('Error al conectar con el backend');
    const data = await res.json();
    return data.data;
  } catch (err) {
    console.warn('Backend 5001 no disponible, usando datos de demostración:', err.message);
    return {
      sentToday: 4,
      deliveredToday: 4,
      failedToday: 0,
      expiringCount: 2,
      deliveryRate: '100.0'
    };
  }
};

export const fetchWhatsAppCampaigns = async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/campaigns?dev=true`);
    if (!res.ok) throw new Error('Error al conectar con el backend');
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    return [
      {
        id: 'camp-001',
        name: 'Recordatorio 30 días - 2026-07-27',
        trigger_date: '2026-07-27',
        days_before: 30,
        total_sent: 2,
        total_delivered: 2,
        total_failed: 0,
        status: 'completed',
        created_at: '2026-07-27T09:00:00Z'
      }
    ];
  }
};

export const fetchWhatsAppNotifications = async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/notifications?dev=true`);
    if (!res.ok) throw new Error('Error al conectar con el backend');
    const data = await res.json();
    return data.data || [];
  } catch (err) {
    return [
      {
        id: 'notif-001',
        client_name: 'Ing. Fernando Castillo',
        whatsapp_number: '+50762345678',
        policy_number: 'POL-AUTO-2025-9921',
        ramo: 'Vehicular',
        aseguradora: 'SURA Seguros',
        expiry_date: '2026-08-25',
        days_remaining: 30,
        status: 'delivered',
        created_at: '2026-07-27T09:00:05Z'
      },
      {
        id: 'notif-002',
        client_name: 'Distribuidora Logística Global S.A.',
        whatsapp_number: '+5072704500',
        policy_number: 'POL-EMP-2024-8812',
        ramo: 'Empresarial',
        aseguradora: 'Chubb',
        expiry_date: '2026-08-10',
        days_remaining: 30,
        status: 'delivered',
        created_at: '2026-07-27T09:00:06Z'
      }
    ];
  }
};

export const triggerManualCron = async () => {
  try {
    const res = await fetch(`${BACKEND_URL}/cron/trigger-manual?dev=true`, {
      method: 'POST'
    });
    return await res.json();
  } catch (err) {
    return { success: false, error: err.message };
  }
};
