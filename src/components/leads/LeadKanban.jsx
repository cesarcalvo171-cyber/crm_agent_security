import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { ConvertLeadModal } from './ConvertLeadModal';
import {
  UserPlus,
  MessageSquare,
  DollarSign,
  LayoutGrid,
  List,
  Search,
  ChevronDown
} from 'lucide-react';

export const LeadKanban = ({ onOpenNewLeadModal }) => {
  const { leads, updateLeadStage } = useCRM();
  const [selectedLeadForConvert, setSelectedLeadForConvert] = useState(null);
  const [activeLeadDrawer, setActiveLeadDrawer] = useState(null);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'list'
  const [searchTerm, setSearchTerm] = useState('');

  // Pagination state per column for Kanban view (default 10 leads per column)
  const [columnLimits, setColumnLimits] = useState({
    nuevo: 10,
    contactado: 10,
    cotizado: 10,
    ganado: 10,
    perdido: 10
  });

  const stages = [
    { id: 'nuevo', label: '1. Nuevo Prospecto', headerBadge: 'bg-slate-100 text-slate-800 border-slate-300' },
    { id: 'contactado', label: '2. Contactado', headerBadge: 'bg-[#E8EAF6] text-[#1A237E] border-[#3F51B5]/30' },
    { id: 'cotizado', label: '3. Cotización Enviada', headerBadge: 'bg-[#FFF3E0] text-[#EF6C00] border-[#FF9800]/30' },
    { id: 'ganado', label: '4. Venta Cerrada (Ganado)', headerBadge: 'bg-[#E8F5E9] text-[#2E7D32] border-[#4CAF50]/30' },
    { id: 'perdido', label: '5. Perdido', headerBadge: 'bg-rose-100 text-rose-800 border-rose-200' },
  ];

  const filteredLeads = leads.filter(
    (l) =>
      l.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.ramo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLoadMore = (stageId) => {
    setColumnLimits((prev) => ({
      ...prev,
      [stageId]: (prev[stageId] || 10) + 10
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Gestión de Prospectos (Leads)</span>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 font-bold">
              {leads.length} Registrados
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            El cierre de venta y creación de expediente de Cliente se dispara exclusivamente al cambiar la etapa a <span className="text-[#2E7D32] font-extrabold">"4. Venta Cerrada (Ganado)"</span> desde el selector de la tarjeta.
          </p>
        </div>

        {/* View Mode Toggle & Quick Action */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-slate-100 border border-slate-200 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                viewMode === 'kanban' ? 'bg-[#1A237E] text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Tablero</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                viewMode === 'list' ? 'bg-[#1A237E] text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Lista / Tabla</span>
            </button>
          </div>

          <button
            onClick={onOpenNewLeadModal}
            className="bg-[#1A237E] hover:bg-[#283593] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 shrink-0 transition-all shadow-sm"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Registrar Lead</span>
          </button>
        </div>
      </div>

      {/* VIEW MODE: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="flex gap-6 overflow-x-auto pb-6 pt-1 px-1">
          {stages.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.etapa === stage.id);
            const totalStageAmount = stageLeads.reduce((sum, l) => sum + (l.primaEstimada || 0), 0);
            const currentLimit = columnLimits[stage.id] || 10;
            const visibleLeads = stageLeads.slice(0, currentLimit);
            const hasMore = stageLeads.length > currentLimit;

            return (
              <div
                key={stage.id}
                className="w-[320px] shrink-0 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col min-h-[640px] shadow-sm"
              >
                {/* Clean Column Header */}
                <div className="border-b border-slate-200 pb-3 mb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${stage.headerBadge}`}>
                      {stage.label}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      {visibleLeads.length} / {stageLeads.length}
                    </span>
                  </div>

                  <div className="bg-white px-3 py-2 rounded-xl border border-slate-200 flex items-center justify-between text-xs shadow-xs">
                    <span className="text-slate-500 text-[11px] uppercase font-semibold">Prima Est. Total:</span>
                    <span className="text-[#2E7D32] font-extrabold text-xs">
                      ${totalStageAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Cards List */}
                <div className="space-y-5 flex-1 overflow-y-auto pr-2">
                  {visibleLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="corp-card p-5 rounded-2xl border border-slate-200 space-y-3 shadow-sm bg-white"
                    >
                      <div
                        onClick={() => setActiveLeadDrawer(lead)}
                        className="cursor-pointer group"
                      >
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#1A237E] transition-colors line-clamp-1">
                          {lead.nombre}
                        </h4>
                        <span className="inline-block mt-1 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                          Ramo: {lead.ramo}
                        </span>
                      </div>

                      <div className="text-xs text-slate-600 space-y-1.5 pt-1">
                        <div className="flex items-center space-x-2 text-slate-500">
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{lead.telefono}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-slate-900">
                          <DollarSign className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                          <span className="font-bold text-[#2E7D32]">${lead.primaEstimada}</span>
                          <span className="text-[10px] text-slate-400">/ año</span>
                        </div>
                      </div>

                      {lead.notas && (
                        <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl line-clamp-2 border border-slate-200 leading-relaxed">
                          {lead.notas}
                        </p>
                      )}

                      {/* Stage Select Only */}
                      <div className="pt-3 border-t border-slate-100 space-y-1">
                        <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                          Mover Etapa:
                        </label>
                        <select
                          value={lead.etapa}
                          onChange={(e) => {
                            const next = e.target.value;
                            if (next === 'ganado') {
                              setSelectedLeadForConvert(lead);
                            } else {
                              updateLeadStage(lead.id, next);
                            }
                          }}
                          className="w-full bg-slate-50 text-xs text-slate-800 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#1A237E] focus:bg-white font-semibold"
                        >
                          {stages.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="text-center py-8 text-xs text-slate-400 border border-dashed border-slate-300 rounded-2xl">
                      Sin prospectos en esta etapa
                    </div>
                  )}

                  {/* Load More Button per Column */}
                  {hasMore && (
                    <button
                      onClick={() => handleLoadMore(stage.id)}
                      className="w-full py-2.5 px-4 bg-white hover:bg-slate-100 border border-slate-200 text-[#1A237E] text-xs font-bold rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5"
                    >
                      <span>Cargar 10 más ({stageLeads.length - currentLimit} restantes)</span>
                      <ChevronDown className="w-4 h-4 text-[#1A237E]" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW MODE: LIST / TABLE VIEW */}
      {viewMode === 'list' && (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Filtrar prospectos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
              />
            </div>
          </div>

          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Prospecto</th>
                <th className="py-3.5 px-5">Contacto</th>
                <th className="py-3.5 px-5">Ramo</th>
                <th className="py-3.5 px-5">Prima Estimada</th>
                <th className="py-3.5 px-5">Etapa Actual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-5">
                    <div className="font-bold text-slate-900 text-sm">{lead.nombre}</div>
                    <div className="text-[10px] text-slate-400">ID #{lead.id}</div>
                  </td>
                  <td className="py-4 px-5">
                    <div className="text-slate-800">{lead.telefono}</div>
                    <div className="text-slate-500">{lead.email}</div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 uppercase font-semibold text-[10px]">
                      {lead.ramo}
                    </span>
                  </td>
                  <td className="py-4 px-5 font-bold text-[#2E7D32] text-sm">
                    ${lead.primaEstimada}
                  </td>
                  <td className="py-4 px-5">
                    <select
                      value={lead.etapa}
                      onChange={(e) => {
                        const next = e.target.value;
                        if (next === 'ganado') {
                          setSelectedLeadForConvert(lead);
                        } else {
                          updateLeadStage(lead.id, next);
                        }
                      }}
                      className="bg-slate-50 text-xs text-slate-800 border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#1A237E]"
                    >
                      {stages.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Convert Lead Modal */}
      {selectedLeadForConvert && (
        <ConvertLeadModal
          lead={selectedLeadForConvert}
          isOpen={!!selectedLeadForConvert}
          onClose={() => setSelectedLeadForConvert(null)}
        />
      )}

      {/* Lead Detail Drawer */}
      {activeLeadDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border-l border-slate-200 p-6 overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{activeLeadDrawer.nombre}</h3>
                <span className="text-xs text-slate-400">Prospecto ID #{activeLeadDrawer.id}</span>
              </div>
              <button
                onClick={() => setActiveLeadDrawer(null)}
                className="text-slate-400 hover:text-slate-800 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Email</span>
                <span className="text-slate-800">{activeLeadDrawer.email}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Teléfono / WhatsApp</span>
                <span className="text-slate-800">{activeLeadDrawer.telefono}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Ramo de Interés</span>
                <span className="text-slate-800 capitalize">{activeLeadDrawer.ramo}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Prima Estimada</span>
                <span className="text-[#2E7D32] font-extrabold">${activeLeadDrawer.primaEstimada}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Historial de Actividades
              </h4>
              <div className="space-y-2">
                {activeLeadDrawer.historial?.map((h, i) => (
                  <div key={i} className="bg-slate-50 p-3 rounded-xl text-xs space-y-1 border border-slate-200">
                    <div className="text-[10px] text-slate-400 font-semibold">{h.fecha}</div>
                    <div className="text-slate-800">{h.accion}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
