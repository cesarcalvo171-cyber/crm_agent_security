import React, { useState, useEffect } from 'react';
import {
  fetchWhatsAppStats,
  fetchWhatsAppCampaigns,
  fetchWhatsAppNotifications,
  triggerManualCron
} from '../../services/whatsappApi';
import {
  Send,
  CheckCheck,
  AlertCircle,
  Clock,
  RefreshCw,
  Play,
  MessageSquare,
  ShieldAlert,
  Search,
  Filter
} from 'lucide-react';

export const WhatsAppDashboard = () => {
  const [stats, setStats] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState('notifications'); // 'notifications' | 'campaigns'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadData = async () => {
    setLoading(true);
    try {
      const [sData, cData, nData] = await Promise.all([
        fetchWhatsAppStats(),
        fetchWhatsAppCampaigns(),
        fetchWhatsAppNotifications()
      ]);
      setStats(sData);
      setCampaigns(cData);
      setNotifications(nData);
    } catch (err) {
      console.error('Error cargando datos de WhatsApp:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleManualTrigger = async () => {
    setTriggering(true);
    try {
      const res = await triggerManualCron();
      if (res.success) {
        alert('Escaneo manual iniciado en segundo plano.');
        setTimeout(loadData, 2000);
      } else {
        alert('Error: ' + (res.error || 'No se pudo iniciar'));
      }
    } finally {
      setTriggering(false);
    }
  };

  const filteredNotifications = notifications.filter((item) => {
    const matchesSearch =
      (item.client_name && item.client_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.policy_number && item.policy_number.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.whatsapp_number && item.whatsapp_number.includes(searchTerm));
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Action Bar & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#1A237E] to-[#283593] p-6 rounded-2xl text-white shadow-md">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-extrabold text-xs border border-emerald-400/30">
              Solo Administrador (Read-Only)
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white/10 text-white font-bold text-xs">
              Puerto 5001
            </span>
          </div>
          <h2 className="text-xl font-bold mt-2 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>Monitoreo de Envíos de WhatsApp</span>
          </h2>
          <p className="text-xs text-blue-100/80 mt-1">
            Visualiza en tiempo real los avisos automáticos de renovación de pólizas (30 días antes).
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center space-x-1.5 transition-all border border-white/10"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>

          <button
            onClick={handleManualTrigger}
            disabled={triggering}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs flex items-center space-x-1.5 transition-all shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{triggering ? 'Ejecutando...' : 'Ejecutar Escaneo Manual'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Enviados */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Enviados Hoy</span>
            <div className="p-2 rounded-xl bg-blue-50 text-[#1A237E]">
              <Send className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {stats ? stats.sentToday : '-'}
          </div>
          <p className="text-[11px] text-slate-400">Total de mensajes procesados hoy</p>
        </div>

        {/* Card 2: Entregados (Exitosos) */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Entregados / Exitosos</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600">
            {stats ? stats.deliveredToday : '-'}
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold">
            Tasa de efectividad: {stats ? stats.deliveryRate : '100'}%
          </p>
        </div>

        {/* Card 3: Fallidos */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Envíos Fallidos</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-rose-600">
            {stats ? stats.failedToday : '-'}
          </div>
          <p className="text-[11px] text-slate-400">Números no válidos o error de API</p>
        </div>

        {/* Card 4: Próximas a Vencer */}
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pólizas por Vencer (30d)</span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600">
            {stats ? stats.expiringCount : '-'}
          </div>
          <p className="text-[11px] text-slate-400">En la ventana de aviso de 1 mes</p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveSubTab('notifications')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeSubTab === 'notifications'
                ? 'bg-[#1A237E] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Historial de Mensajes Enviados ({notifications.length})
          </button>
          <button
            onClick={() => setActiveSubTab('campaigns')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeSubTab === 'campaigns'
                ? 'bg-[#1A237E] text-white shadow-sm'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            Lotes de Escaneo Diario ({campaigns.length})
          </button>
        </div>

        {activeSubTab === 'notifications' && (
          <div className="flex items-center space-x-2">
            <div className="relative w-48 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar cliente, póliza o tel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
            >
              <option value="all">Todos los estados</option>
              <option value="delivered">Entregados / Exitosos</option>
              <option value="sent">Enviados</option>
              <option value="failed">Fallidos</option>
            </select>
          </div>
        )}
      </div>

      {/* SubTab 1: Log de Notificaciones */}
      {activeSubTab === 'notifications' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Cliente</th>
                  <th className="px-4 py-3.5">WhatsApp</th>
                  <th className="px-4 py-3.5">N° Póliza</th>
                  <th className="px-4 py-3.5">Ramo / Aseguradora</th>
                  <th className="px-4 py-3.5">Vencimiento</th>
                  <th className="px-4 py-3.5">Estado</th>
                  <th className="px-4 py-3.5">Fecha Envío</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredNotifications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                      No hay registros de notificaciones enviados con esos filtros.
                    </td>
                  </tr>
                ) : (
                  filteredNotifications.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-bold text-slate-900">{row.client_name}</td>
                      <td className="px-4 py-3 text-slate-600 font-mono text-[11px]">
                        {row.whatsapp_number}
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-800">
                        {row.policy_number}
                      </td>
                      <td className="px-4 py-3 text-slate-500">
                        {row.ramo} • <span className="font-semibold text-slate-700">{row.aseguradora}</span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#EF6C00]">
                        {row.expiry_date}
                      </td>
                      <td className="px-4 py-3">
                        {row.status === 'delivered' || row.status === 'read' ? (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center w-fit space-x-1">
                            <CheckCheck className="w-3 h-3" />
                            <span>Entregado</span>
                          </span>
                        ) : row.status === 'failed' ? (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-rose-50 text-rose-700 border border-rose-200 flex items-center w-fit space-x-1" title={row.failed_reason}>
                            <AlertCircle className="w-3 h-3" />
                            <span>Fallido</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-blue-50 text-blue-700 border border-blue-200 flex items-center w-fit space-x-1">
                            <Send className="w-3 h-3" />
                            <span>Enviado</span>
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-400">
                        {row.created_at ? new Date(row.created_at).toLocaleString() : '-'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SubTab 2: Historial de Campañas / Lotes */}
      {activeSubTab === 'campaigns' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Nombre del Lote</th>
                  <th className="px-4 py-3.5">Fecha Ejecución</th>
                  <th className="px-4 py-3.5">Intervalo</th>
                  <th className="px-4 py-3.5 text-center">Total Enviados</th>
                  <th className="px-4 py-3.5 text-center">Entregados</th>
                  <th className="px-4 py-3.5">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {campaigns.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                      No hay registros de campañas ejecutadas.
                    </td>
                  </tr>
                ) : (
                  campaigns.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-bold text-slate-900">{c.name}</td>
                      <td className="px-4 py-3 text-slate-600">{c.trigger_date}</td>
                      <td className="px-4 py-3 text-slate-500 font-semibold">{c.days_before} Días Antes</td>
                      <td className="px-4 py-3 text-center font-bold text-[#1A237E]">{c.total_sent || 0}</td>
                      <td className="px-4 py-3 text-center font-bold text-emerald-600">{c.total_delivered || c.total_sent || 0}</td>
                      <td className="px-4 py-3">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
