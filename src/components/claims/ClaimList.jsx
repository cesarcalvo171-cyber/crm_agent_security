import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import {
  AlertTriangle,
  Search,
  PlusCircle,
  ChevronRight,
  RefreshCw
} from 'lucide-react';

export const ClaimList = ({ onOpenNewClaimModal }) => {
  const { siniestros, polizas, clientes, updateSiniestroEtapa } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClaimDetail, setSelectedClaimDetail] = useState(null);

  const stagesList = [
    { id: 'Aprobado', label: '1. Aprobado', color: 'bg-slate-100 text-[#09C80D] border-[#09C80D]' },
    { id: 'Reprobado', label: '2. Reprobado', color: 'bg-[#FFF3E0] text-[#EF6C00] border-[#FF9800]/30' },
   
  ];

  const filteredClaims = siniestros.filter(
    (s) =>
      s.numeroReclamo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Gestión de Reclamos y Siniestros</span>
          </h2>
          <div>
            
          </div>
           <span className="text-xs px-2.5 py-0.5 rounded-lg bg-rose-100 text-rose-800 font-bold border border-rose-200">
              
              {siniestros.length} Casos Activos
            </span>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar reclamo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
            />
          </div>
          <button
            onClick={onOpenNewClaimModal}
            className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shrink-0 transition-all shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Registrar Siniestro</span>
          </button>
        </div>
      </div>

      {/* Claims Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClaims.map((sin) => {
          const poliza = polizas.find((p) => p.id === sin.polizaId);
          const cliente = clientes.find((c) => c.id === sin.clienteId);

          return (
            <div
              key={sin.id}
              className="corp-card p-5 rounded-2xl border border-slate-200 space-y-4 flex flex-col justify-between bg-white shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider block">
                      Reclamo #{sin.numeroReclamo}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1 mt-0.5">{sin.titulo}</h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase border ${
                    stagesList.find(s => s.id === sin.etapa)?.color || 'bg-slate-100 text-slate-800'
                  }`}>
                    {sin.etapa}
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="text-slate-700">
                    <span className="text-slate-400">Cliente:</span> <strong className="text-slate-900">{cliente?.nombre}</strong>
                  </div>
                  <div className="text-slate-500">
                    <span className="text-slate-400">Póliza:</span> {poliza?.numeroPoliza} ({poliza?.ramo.toUpperCase()})
                  </div>
                  <div className="text-slate-500">
                    <span className="text-slate-400">Fecha Evento:</span> {sin.fechaEvento}
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2">{sin.descripcion}</p>

                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Monto Estimado</span>
                    <span className="text-[#2E7D32] font-extrabold text-sm">${sin.montoEstimado}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Ajustador</span>
                    <span className="text-slate-700 font-semibold">{sin.ajustador}</span>
                  </div>
                </div>

                {/* Interactive Stage Selector */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-semibold uppercase flex items-center space-x-1">
                    <RefreshCw className="w-3 h-3 text-slate-400" />
                    <span>Cambiar Estado:</span>
                  </span>
                  <select
                    value={sin.etapa}
                    onChange={(e) => updateSiniestroEtapa(sin.id, e.target.value)}
                    className="bg-slate-50 text-xs text-slate-800 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-[#1A237E] font-semibold"
                  >
                    {stagesList.map((stg) => (
                      <option key={stg.id} value={stg.id}>
                        {stg.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedClaimDetail(sin)}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs py-2 rounded-xl font-bold transition-colors flex items-center justify-center space-x-1 mt-2"
              >
                <span>Ver Timeline y Expediente Completo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Claim Detail Drawer */}
      {selectedClaimDetail && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border-l border-slate-200 p-6 overflow-y-auto space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs text-rose-700 font-bold uppercase">Detalle de Reclamo</span>
                <h3 className="text-base font-extrabold text-slate-900">Siniestro #{selectedClaimDetail.numeroReclamo}</h3>
              </div>
              <button
                onClick={() => setSelectedClaimDetail(null)}
                className="text-slate-400 hover:text-slate-800 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Actualizar Fase del Reclamo</span>
                <select
                  value={selectedClaimDetail.etapa}
                  onChange={(e) => {
                    const newEtapa = e.target.value;
                    updateSiniestroEtapa(selectedClaimDetail.id, newEtapa);
                    setSelectedClaimDetail((prev) => ({ ...prev, etapa: newEtapa }));
                  }}
                  className="w-full bg-white border border-slate-200 text-slate-900 text-xs px-3 py-2 rounded-xl focus:outline-none"
                >
                  {stagesList.map((stg) => (
                    <option key={stg.id} value={stg.id}>
                      {stg.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-900">{selectedClaimDetail.titulo}</div>
                <div className="text-slate-700">{selectedClaimDetail.descripcion}</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Lugar del Incidente</span>
                  <span className="text-slate-800 font-semibold">{selectedClaimDetail.lugarEvento}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Terceros Afectados</span>
                  <span className="text-[#EF6C00] font-bold">{selectedClaimDetail.tercerosAfectados}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
