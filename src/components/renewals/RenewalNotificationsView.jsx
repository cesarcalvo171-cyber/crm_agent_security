import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Search,
  Send,
  User,
  Phone,
  Filter
} from 'lucide-react';

export const RenewalNotificationsView = () => {
  // Obtenemos pólizas y clientes desde el estado global del CRM (con valores por defecto por seguridad)
  const { polizas = [], clientes = [] } = useCRM();

  // Estados locales para el buscador y el filtro
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');

  // Obtenemos la fecha de HOY en formato 'YYYY-MM-DD' para comparar
  const todayStr = new Date().toISOString().split('T')[0];

  // Restar 30 días a la fecha de vencimiento
  const CalculateSendDate = (expiryDateStr) => {
    const expiryDate = new Date(expiryDateStr + 'T00:00:00');
    const sendDate = new Date(expiryDate);

    // Restar 30 días a la fecha de vencimiento
    sendDate.setDate(sendDate.getDate() - 30);
    // Devolver la fecha en formato 'YYYY-MM-DD'
    return sendDate.toISOString().split('T')[0];
  };

  // Datos de la lista de pólizas enriquecidos con datos del cliente y estado
  const enrichedNotifications = polizas.map((p) => {
    // Buscar el cliente correspondiente a la póliza
    const cliente = clientes.find((c) => c.id === p.clienteId);

    // Calcular fecha en que debe salir el aviso de renovación (30 días antes)
    const scheduledSendDate = CalculateSendDate(p.fechaVencimiento);

    // Ver si la fecha agendada es menor o igual a HOY
    const isSent = scheduledSendDate <= todayStr;
    const notificationStatus = isSent ? 'enviado' : 'pendiente';

    // Retornamos la póliza enriquecida con todos sus campos
    return {
      ...p,
      clienteNombre: cliente ? cliente.nombre : 'Cliente no encontrado',
      clientDni: cliente ? cliente.identificacion : 'N/A',
      clientPhone: cliente ? (cliente.telefono || cliente.whatsapp_number) : 'N/A',
      scheduledSendDate,
      notificationStatus
    };
  });

  // Filtrar la lista según la búsqueda por texto y el estado seleccionado
  const filteredData = enrichedNotifications.filter((p) => {
    const matchesSearchTerm =
      p.clienteNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.numeroPoliza.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.aseguradora.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'todos' || p.notificationStatus === statusFilter;

    // Retornar explícitamente el resultado booleano
    return matchesSearchTerm && matchesStatus;
  });

  // Contadores para los badges superiores
  const countPending = enrichedNotifications.filter((i) => i.notificationStatus === 'pendiente').length;
  const countSent = enrichedNotifications.filter((i) => i.notificationStatus === 'enviado').length;

  return (
    <div className="space-y-6">
      {/* 1. Header Banner Principal */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#1A237E] to-[#283593] p-6 rounded-2xl text-white shadow-md">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 font-extrabold text-xs border border-emerald-400/30">
              Cronograma Automático de 30 Días
            </span>
          </div>
          <h2 className="text-xl font-bold mt-2 flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            <span>Notificaciones de Renovación de Pólizas</span>
          </h2>
          <p className="text-xs text-blue-100/80 mt-1">
            Programación y monitoreo de mensajes de recordatorio por WhatsApp agendados a 1 mes de vencer.
          </p>
        </div>

        {/* Tarjetas de Contadores Rápido */}
        <div className="flex items-center space-x-3 shrink-0">
          <div className="bg-white/10 backdrop-blur-xs px-4 py-2 rounded-xl border border-white/10 text-center">
            <span className="block text-[10px] uppercase font-bold text-amber-300">Pendientes</span>
            <span className="text-lg font-black text-white">{countPending}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-xs px-4 py-2 rounded-xl border border-white/10 text-center">
            <span className="block text-[10px] uppercase font-bold text-emerald-300">Enviadas / Procesadas</span>
            <span className="text-lg font-black text-white">{countSent}</span>
          </div>
        </div>
      </div>

      {/* 2. Barra de Filtros y Buscador */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
        {/* Botones de Filtro por Estado */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          <button
            onClick={() => setStatusFilter('todos')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'todos'
                ? 'bg-[#1A237E] text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Todas ({enrichedNotifications.length})
          </button>

          <button
            onClick={() => setStatusFilter('pendiente')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'pendiente'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Pendientes ({countPending})
          </button>

          <button
            onClick={() => setStatusFilter('enviado')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              statusFilter === 'enviado'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
          >
            Enviadas ({countSent})
          </button>
        </div>

        {/* Input de Búsqueda */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por cliente, póliza o aseguradora..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
          />
        </div>
      </div>

      {/* 3. Tabla Principal de Notificaciones */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            {/* Cabecera de la Tabla */}
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Cliente Titular</th>
                <th className="py-3.5 px-5">Póliza / Aseguradora</th>
                <th className="py-3.5 px-5">Fecha Inicio</th>
                <th className="py-3.5 px-5">Fecha Fin (Vencimiento)</th>
                <th className="py-3.5 px-5">Fecha Agendada Envío</th>
                <th className="py-3.5 px-5 text-center">Estado Notificación</th>
              </tr>
            </thead>

            {/* Cuerpo de la Tabla */}
            <tbody className="divide-y divide-slate-200">
              {filteredData.length === 0 ? (
                // Estado vacío si no hay coincidencias en la búsqueda
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No se encontraron pólizas ni notificaciones con los filtros seleccionados.
                  </td>
                </tr>
              ) : (
                // Recorremos las pólizas filtradas
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    {/* 1. Cliente */}
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                        <User className="w-3.5 h-3.5 text-[#1A237E]" />
                        <span>{item.clienteNombre}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center space-x-2 mt-0.5">
                        <span>DNI: {item.clientDni}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-0.5">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{item.clientPhone}</span>
                        </span>
                      </div>
                    </td>

                    {/* 2. Póliza y Ramo */}
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900">{item.numeroPoliza}</div>
                      <div className="text-[11px] text-slate-500">
                        {item.aseguradora} • <span className="uppercase text-[10px] font-bold text-[#1A237E] bg-blue-50 px-1.5 py-0.5 rounded">{item.ramo}</span>
                      </div>
                    </td>

                    {/* 3. Fecha Inicio */}
                    <td className="py-4 px-5 text-slate-600 font-semibold">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.fechaInicio}</span>
                      </div>
                    </td>

                    {/* 4. Fecha Fin (Vencimiento) */}
                    <td className="py-4 px-5 font-bold text-[#EF6C00]">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-[#EF6C00]" />
                        <span>{item.fechaVencimiento}</span>
                      </div>
                    </td>

                    {/* 5. Fecha Agendada de Envío (Calculada a 30 días antes) */}
                    <td className="py-4 px-5">
                      <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-[#E8EAF6] text-[#1A237E] font-extrabold border border-[#3F51B5]/20 text-xs">
                        <Send className="w-3.5 h-3.5 text-[#1A237E]" />
                        <span>{item.scheduledSendDate}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">(30 días antes de vencer)</div>
                    </td>

                    {/* 6. Estado Pendiente / Enviado */}
                    <td className="py-4 px-5 text-center">
                      {item.notificationStatus === 'enviado' ? (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#E8F5E9] text-[#2E7D32] border border-[#4CAF50]/30 shadow-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Enviado</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-300/60 shadow-xs">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Pendiente</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};