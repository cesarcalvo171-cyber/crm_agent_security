import React, { useState, useEffect } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Plus, Building2, CheckCircle2, MessageSquare , Edit2, Trash2, ShieldCheck, FileText, User } from 'lucide-react';
import { WhatsAppDashboard } from './WhatsAppDashboard';

export const AdminPanel = () => {
  const { ramos, setRamos, addRamo, aseguradoras, addAseguradora, showToast, updateRamo, deleteRamo, deleteAseguradora, auditLogs, fetchAuditLogs } = useCRM();
  const [activeTab, setActiveTab] = useState('ramos');

  const [newRamoName, setNewRamoName] = useState('');
  const [newRamoCommission, setNewRamoCommission] = useState('18%');
  const [newAseguradoraName, setNewAseguradoraName] = useState('');

  useEffect(() => {
    if (activeTab === 'auditoria') {
      fetchAuditLogs();
    }
  }, [activeTab]);

   const handleAddRamo = (e) => {
    e.preventDefault();
    if (!newRamoName) return;

    // Creamos el objeto del ramo
    const newRamoObj = {
      id: newRamoName.toLowerCase().replace(/\s+/g, '-'),
      nombre: newRamoName,
      icono: 'ShieldCheck',
      color: 'slate',
      comisionBase: newRamoCommission
    };

    // Llamamos a addRamo que se encarga de guardarlo en Supabase y mostrar el Toast
    addRamo(newRamoObj);
    
    // Limpiamos el input del formulario
    setNewRamoName('');
  };

  const handleAddAseguradora = (e) => {
    e.preventDefault();
    if (!newAseguradoraName) return;
    addAseguradora(newAseguradoraName);
    setNewAseguradoraName('');
  };

  return (
    <div className="space-y-6">
    
      {/*
       */}<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Panel de Configuración Administrativa</span>
           
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Gestión de ramos de seguro, aseguradoras aliadas y monitoreo en tiempo real de notificaciones de WhatsApp.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
       {
        /*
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
        </button> */
       } 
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

        <button
          onClick={() => setActiveTab('auditoria')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center space-x-1.5 ${
            activeTab === 'auditoria'
              ? 'bg-[#1A237E] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Bitácora de Auditoría</span>
        </button>
      </div>

      {/* Content: WhatsApp Dashboard *
      {activeTab === 'whatsapp' && <WhatsAppDashboard />}/}
      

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
    <div key={r.id} className="corp-card p-5 rounded-2xl border border-slate-200 space-y-3 bg-white shadow-sm hover:border-[#1A237E] transition-all">
      <div className="flex items-center justify-between">
        <span className="font-bold text-slate-900 text-sm">{r.nombre}</span>
        <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-extrabold bg-[#E8EAF6] text-[#1A237E] border border-[#3F51B5]/30">
          {r.comisionBase || r.comision_base} Comisión
        </span>
      </div>
      
      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
        <span>Identificador: {r.id}</span>
        
        {/* Acciones de Editar y Eliminar */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => {
              const newComm = window.prompt(`Nueva comisión para ${r.nombre}:`, r.comisionBase || r.comision_base);
              if (newComm) updateRamo(r.id, newComm);
            }}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#1A237E] text-slate-600 hover:text-white transition-colors"
            title="Editar Porcentaje de Comisión"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={() => deleteRamo(r.id)}
            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white transition-colors"
            title="Eliminar Ramo"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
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
                
                   <button
            onClick={() => deleteAseguradora(a)}
            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white transition-colors"
            title="Eliminar Compañía Aseguradora"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
                </div>
              ))}
              
            </div>
          </div>
        </div>
      )}

      {/* Content: Bitácora de Auditoría */}
      {activeTab === 'auditoria' && (
        <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#1A237E]" />
                <span>Historial de Acciones y Auditoría de Usuarios</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Registro de trazabilidad sobre creaciones, modificaciones y eliminaciones de registros en el CRM.
              </p>
            </div>
            <button
              onClick={fetchAuditLogs}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              Actualizar Bitácora
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-900 uppercase text-[10px]">
                <tr>
                  <th className="p-3">Fecha y Hora</th>
                  <th className="p-3">Usuario / Email</th>
                  <th className="p-3">Acción</th>
                  <th className="p-3">Módulo</th>
                  <th className="p-3">ID Registro</th>
                  <th className="p-3">Detalles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-slate-400">
                      No hay eventos registrados en la bitácora todavía.
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50">
                      <td className="p-3 whitespace-nowrap text-slate-500">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="p-3 font-semibold text-slate-900">
                        {log.user_email}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                          log.action.includes('ELIMINAR') 
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="p-3 uppercase font-bold text-slate-500">{log.entity_type}</td>
                      <td className="p-3 font-mono text-[11px] text-slate-500">{log.entity_id || '-'}</td>
                      <td className="p-3 text-slate-600 max-w-xs truncate">{log.details}</td>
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
