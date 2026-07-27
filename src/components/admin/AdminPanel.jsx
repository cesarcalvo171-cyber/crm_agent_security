import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Plus, Building2, CheckCircle2, MessageSquare } from 'lucide-react';
import { WhatsAppDashboard } from './WhatsAppDashboard';

export const AdminPanel = () => {
  const { ramos, setRamos, aseguradoras, addAseguradora, showToast } = useCRM();
  const [activeTab, setActiveTab] = useState('whatsapp');

  const [newRamoName, setNewRamoName] = useState('');
  const [newRamoCommission, setNewRamoCommission] = useState('18%');
  const [newAseguradoraName, setNewAseguradoraName] = useState('');

  const handleAddRamo = (e) => {
    e.preventDefault();
    if (!newRamoName) return;
    const newRamoObj = {
      id: newRamoName.toLowerCase().replace(/\s+/g, '-'),
      nombre: newRamoName,
      icono: 'ShieldCheck',
      color: 'slate',
      comisionBase: newRamoCommission
    };
    setRamos((prev) => [...prev, newRamoObj]);
    setNewRamoName('');
    showToast(`Ramo "${newRamoName}" agregado a la configuración.`);
  };

  const handleAddAseguradora = (e) => {
    e.preventDefault();
    if (!newAseguradoraName) return;
    addAseguradora(newAseguradoraName);
    setNewAseguradoraName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Panel de Configuración Administrativa</span>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-purple-100 text-purple-800 font-bold border border-purple-200">
              Ruta /admin Exclusiva (Solo Admin)
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Gestión de ramos de seguro, aseguradoras aliadas y monitoreo en tiempo real de notificaciones de WhatsApp.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 ${
            activeTab === 'whatsapp'
              ? 'bg-[#1A237E] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Monitor WhatsApp / Renovaciones</span>
        </button>
        <button
          onClick={() => setActiveTab('ramos')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === 'ramos'
              ? 'bg-[#1A237E] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          Ramos y Comisiones
        </button>
        <button
          onClick={() => setActiveTab('aseguradoras')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === 'aseguradoras'
              ? 'bg-[#1A237E] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          Compañías Aseguradoras Aliadas ({aseguradoras.length})
        </button>
      </div>

      {/* Content: WhatsApp Dashboard */}
      {activeTab === 'whatsapp' && <WhatsAppDashboard />}

      {/* Content: Ramos */}
      {activeTab === 'ramos' && (
        <div className="space-y-6">
          <form onSubmit={handleAddRamo} className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row items-end gap-3 shadow-sm">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">Nombre del Ramo</label>
              <input
                type="text"
                placeholder="Ej: Ciberriesgo / Transporte"
                value={newRamoName}
                onChange={(e) => setNewRamoName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>
            <div className="w-full sm:w-36">
              <label className="block text-xs font-bold text-slate-700 mb-1">Comisión Base</label>
              <input
                type="text"
                value={newRamoCommission}
                onChange={(e) => setNewRamoCommission(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#1A237E] hover:bg-[#283593] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar Ramo</span>
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ramos.map((r) => (
              <div key={r.id} className="corp-card p-5 rounded-2xl border border-slate-200 space-y-2 bg-white shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">{r.nombre}</span>
                  <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-[#E8EAF6] text-[#1A237E] border border-[#3F51B5]/30">
                    {r.comisionBase} Comisión
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">Identificador: {r.id}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content Aseguradoras Form */}
      {activeTab === 'aseguradoras' && (
        <div className="space-y-6">
          <form onSubmit={handleAddAseguradora} className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row items-end gap-4 shadow-sm">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Nombre de la Nueva Compañía Aseguradora *
              </label>
              <input
                type="text"
                placeholder="Ej: Banesco Seguros / Pan-American Life"
                value={newAseguradoraName}
                onChange={(e) => setNewAseguradoraName(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#1A237E] hover:bg-[#283593] text-white font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>+ Agregar Compañía Aseguradora</span>
            </button>
          </form>

          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-[#1A237E]" />
              <span>Directorio de Compañías Aseguradoras Registradas</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {aseguradoras.map((a) => (
                <div
                  key={a}
                  className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center justify-between"
                >
                  <span className="text-xs font-bold text-slate-900">{a}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
