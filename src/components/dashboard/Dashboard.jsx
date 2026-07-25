import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Briefcase,
  FileCheck2,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  ArrowRight
} from 'lucide-react';

export const Dashboard = ({ onOpenNewLeadModal, onOpenNewClaimModal }) => {
  const { leads, clientes, polizas, siniestros } = useCRM();
  const navigate = useNavigate();

  const activeLeads = leads.filter((l) => l.etapa !== 'ganado' && l.etapa !== 'perdido');
  const activeClients = clientes.filter((c) => c.estado === 'activo');
  const expiringPolicies = polizas.filter((p) => p.estado === 'proxima_vencer');
  const openClaims = siniestros.filter((s) => s.etapa !== 'aprobado' && s.etapa !== 'rechazado');
  const totalPremium = polizas.reduce((sum, p) => sum + (p.montoPrima || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header Banner White Corporate */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="max-w-3xl">
          <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-lg bg-[#E8EAF6] text-[#1A237E] text-xs font-bold mb-3 border border-[#3F51B5]/20">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Consola de Operaciones de Correduría de Seguros</span>
          </span>
          <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Gestión Integral de Prospectos, Pólizas y Reclamos
          </h1>
          <p className="text-slate-600 text-xs md:text-sm mt-2 leading-relaxed">
            Administra el ciclo completo del cliente: captación de prospectos, emisión automática de pólizas por cierre de venta y seguimiento en línea del avance de reclamos.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
           
            {/*
             <button
              onClick={onOpenNewLeadModal}
              className="bg-[#1A237E] hover:bg-[#283593] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-sm"
            >
              <span>+ Nuevo Prospecto</span>
            </button>
             */}
            {/*
            <button
              onClick={onOpenNewClaimModal}
              className="bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-sm"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Registrar Siniestro</span>
            </button>
             */}
            
          </div>
        </div>
      </div>

      {/* KPI Cards Grid Crisp White */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div
          onClick={() => navigate('/app/leads')}
          className="corp-card p-5 rounded-2xl cursor-pointer hover:border-[#1A237E] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Leads Activos</span>
            <div className="w-9 h-9 rounded-xl bg-[#E8EAF6] text-[#1A237E] flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-3">{activeLeads.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">En embudo de venta</div>
        </div>

        {/* Card 2 */}
        <div
          onClick={() => navigate('/app/clientes')}
          className="corp-card p-5 rounded-2xl cursor-pointer hover:border-[#1A237E] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Clientes Totales</span>
            <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-3">{activeClients.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Expedientes vigentes</div>
        </div>

        {/* Card 3 */}
        <div
          onClick={() => navigate('/app/polizas')}
          className="corp-card p-5 rounded-2xl cursor-pointer hover:border-[#EF6C00] transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Por Renovar (30d)</span>
            <div className="w-9 h-9 rounded-xl bg-[#FFF3E0] text-[#EF6C00] flex items-center justify-center font-bold">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#EF6C00] mt-3">{expiringPolicies.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">Vencimiento cercano</div>
        </div>

        {/* Card 4 */}
        <div
          onClick={() => navigate('/app/siniestros')}
          className="corp-card p-5 rounded-2xl cursor-pointer hover:border-rose-500 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Reclamos Activos</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-rose-700 mt-3">{openClaims.length}</div>
          <div className="text-[11px] text-slate-500 mt-1">En evaluación / tramite</div>
        </div>

        {/* Card 5 */}
        <div className="corp-card p-5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Prima Gestionada</span>
            <div className="w-9 h-9 rounded-xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#2E7D32] mt-3">
            ${totalPremium.toLocaleString('en-US', { minimumFractionDigits: 0 })}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Cartera activa de seguro</div>
        </div>
      </div>

      {/* Middle Section: Recent Claims & Expiring Policies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expiring Policies */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <FileCheck2 className="w-5 h-5 text-[#EF6C00]" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Pólizas con Próximo Vencimiento
              </h2>
            </div>
            <button
              onClick={() => navigate('/app/polizas')}
              className="text-xs text-[#1A237E] font-bold hover:underline flex items-center space-x-1"
            >
              <span>Ver todas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {expiringPolicies.slice(0, 3).map((pol) => {
              const client = clientes.find((c) => c.id === pol.clienteId);
              return (
                <div key={pol.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{client?.nombre || 'Cliente'}</div>
                    <div className="text-[11px] text-slate-500">
                      Póliza #{pol.numeroPoliza} ({pol.ramo.toUpperCase()}) • Vence: <span className="text-[#EF6C00] font-bold">{pol.fechaVencimiento}</span>
                    </div>
                  </div>
                  <span className="text-[#2E7D32] font-extrabold text-xs">${pol.montoPrima}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Claims Stream */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Reclamos de Siniestros Recientes
              </h2>
            </div>
            <button
              onClick={() => navigate('/app/siniestros')}
              className="text-xs text-rose-700 font-bold hover:underline flex items-center space-x-1"
            >
              <span>Ver todos</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {siniestros.slice(0, 3).map((sin) => (
              <div key={sin.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-900">{sin.titulo}</div>
                  <div className="text-[11px] text-slate-500">
                    Reclamo #{sin.numeroReclamo} • Estimado: <span className="text-slate-800 font-semibold">${sin.montoEstimado}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200">
                  {sin.etapa}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
