import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { ClientClaimFormModal } from './ClientClaimFormModal';
import { EditClientModal } from './EditClientModal';
import { NewPolicyModal } from '../policies/NewPolicyModal';
import { NewClientModal } from './NewClientModal';
import { UserPlus } from 'lucide-react';
import {
  Search,
  User,
  Building2,
  FileCheck2,
  AlertTriangle,
  PlusCircle,
  Mail,
  Phone,
  MapPin,
  Edit2,
  FilePlus,
  Trash2
} from 'lucide-react';

export const ClientList = () => {
  const { clientes, polizas, siniestros, deleteClient } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClientForClaim, setSelectedClientForClaim] = useState(null);
  const [activeClient360, setActiveClient360] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [newPolicyClient, setNewPolicyClient] = useState(null);
  const [isNewClientOpen, setIsNewClientOpen] = useState(false);

  const filteredClients = clientes.filter(
    (c) =>
      c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.identificacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Directorio de Clientes</span>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-[#E8EAF6] text-[#1A237E] font-bold border border-[#3F51B5]/20">
              {clientes.length} Clientes Activos
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Consulta pólizas vigentes, edita datos de contacto, emite nuevas pólizas y gestiona siniestros.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre, DNI o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
          />
        </div>
        <button
    onClick={() => setIsNewClientOpen(true)}
    className="bg-[#1A237E] hover:bg-[#283593] text-white text-xs px-4 py-2 rounded-xl font-extrabold transition-all flex items-center space-x-1.5 shadow-sm shrink-0"
  >
    <UserPlus className="w-4 h-4" />
    <span>+ Registrar Cliente</span>
  </button>

        
      </div>

      {/* Clients Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClients.map((client) => {
          const clientPolizas = polizas.filter((p) => p.clienteId === client.id);
          const clientSiniestros = siniestros.filter((s) => s.clienteId === client.id);

          return (
            <div
              key={client.id}
              className="corp-card p-5 rounded-2xl border border-slate-200 hover:border-[#1A237E] transition-all flex flex-col justify-between space-y-4 bg-white shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#1A237E]">
                      {client.tipoCliente === 'empresa' ? (
                        <Building2 className="w-5 h-5 text-[#EF6C00]" />
                      ) : (
                        <User className="w-5 h-5 text-[#1A237E]" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-tight">{client.nombre}</h3>
                      <span className="text-[11px] text-slate-500">ID: {client.identificacion}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => setEditingClient(client)}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#1A237E] text-slate-500 hover:text-white transition-colors"
                      title="Editar datos del cliente"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => deleteClient(client.id, client.nombre)}
                      className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white transition-colors"
                      title="Eliminar cliente"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-[#E8F5E9] text-[#2E7D32] border border-[#4CAF50]/30">
                      {client.estado}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1.5 pt-1">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{client.telefono}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{client.direccion}</span>
                  </div>
                </div>

                {/* Badges Summary */}
                <div className="flex items-center space-x-3 pt-2">
                  <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-[#E8EAF6] border border-[#3F51B5]/20 text-xs">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#1A237E]" />
                    <span className="text-[#1A237E] font-bold">{clientPolizas.length} Pólizas</span>
                  </div>
                  <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-xs">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-700" />
                    <span className="text-rose-700 font-bold">{clientSiniestros.length} Reclamos</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveClient360(client)}
                  className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs py-2 rounded-xl font-bold transition-colors flex items-center justify-center space-x-1"
                >
                  <span>Expediente</span>
                </button>

                <button
                  onClick={() => setNewPolicyClient(client)}
                  className="w-1/3 bg-[#E8EAF6] hover:bg-[#3F51B5] text-[#1A237E] hover:text-white border border-[#3F51B5]/20 text-xs py-2 rounded-xl font-bold transition-all flex items-center justify-center space-x-1"
                >
                  <FilePlus className="w-3.5 h-3.5" />
                  <span>+ Póliza</span>
                </button>

                <button
                  onClick={() => setSelectedClientForClaim(client)}
                  className="w-1/3 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs py-2 rounded-xl font-extrabold transition-all flex items-center justify-center space-x-1"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>+ Siniestro</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Client Claim Formik Modal */}
      {selectedClientForClaim && (
        <ClientClaimFormModal
          client={selectedClientForClaim}
          isOpen={!!selectedClientForClaim}
          onClose={() => setSelectedClientForClaim(null)}
        />
      )}

      {/* Edit Client Modal */}
      {editingClient && (
        <EditClientModal
          client={editingClient}
          isOpen={!!editingClient}
          onClose={() => setEditingClient(null)}
        />
      )}

      {/* New Policy Modal */}
      {newPolicyClient && (
        <NewPolicyModal
          initialClientId={newPolicyClient.id}
          isOpen={!!newPolicyClient}
          onClose={() => setNewPolicyClient(null)}
        />
      )}

      {/* New Client Modal */}
      {isNewClientOpen && (
        <NewClientModal
          isOpen={isNewClientOpen}
          onClose={() => setIsNewClientOpen(false)}
        />
      )}

      {/* Expediente 360° Drawer Modal */}
      {activeClient360 && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white border-l border-slate-200 p-6 overflow-y-auto space-y-6 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{activeClient360.nombre}</h3>
                <span className="text-xs text-[#1A237E] font-bold">Identificación: {activeClient360.identificacion}</span>
              </div>
              <button
                onClick={() => setActiveClient360(null)}
                className="text-slate-400 hover:text-slate-800 p-1"
              >
                ✕
              </button>
            </div>

            {/* Quick Actions in 360° view */}
            <div className="flex items-center justify-between gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <button
                onClick={() => {
                  const target = activeClient360;
                  setEditingClient(target);
                }}
                className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs px-3.5 py-2 rounded-xl font-bold transition-colors flex items-center space-x-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Editar Cliente</span>
              </button>

              <button
                onClick={() => {
                  const target = activeClient360;
                  setNewPolicyClient(target);
                }}
                className="bg-[#1A237E] hover:bg-[#283593] text-white text-xs px-3.5 py-2 rounded-xl font-bold transition-colors flex items-center space-x-1"
              >
                <FilePlus className="w-3.5 h-3.5" />
                <span>+ Emitir Póliza</span>
              </button>

              <button
                onClick={() => {
                  const target = activeClient360;
                  setSelectedClientForClaim(target);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs px-3.5 py-2 rounded-xl font-bold transition-colors flex items-center space-x-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ Siniestro / Queja</span>
              </button>
            </div>

            {/* Policies Section */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center space-x-2">
                <FileCheck2 className="w-4 h-4 text-[#1A237E]" />
                <span>Pólizas Contratadas</span>
              </h4>
              <div className="space-y-3">
                {polizas
                  .filter((p) => p.clienteId === activeClient360.id)
                  .map((p) => {
                    const expiryDate = new Date(p.fechaVencimiento + 'T00:00:00');
                    const subtractDays = (days) => {
                      const d = new Date(expiryDate);
                      d.setDate(d.getDate() - days);
                      return d.toLocaleDateString();
                    };

                    return (
                      <div key={p.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{p.numeroPoliza} ({p.ramo.toUpperCase()})</span>
                          <span className="text-[#2E7D32] font-bold">${p.montoPrima} / año</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-500">
                          <span>Compañía: {p.aseguradora}</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-md bg-orange-100 text-[#EF6C00] font-bold">Vence: {p.fechaVencimiento}</span>
                        </div>
                        
                        {/* Recordatorio WhatsApp */}
                        <div className="mt-3 pt-3 border-t border-slate-200">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-[#1A237E]" /> 
                            Envío de Recordatorio por WhatsApp
                          </div>
                          <div className="bg-white border border-slate-200 p-2.5 rounded-lg flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-slate-600">Fecha de envío (30 días antes):</span>
                            <span className="text-xs font-bold text-[#1A237E] bg-[#E8EAF6] px-2 py-0.5 rounded-md border border-[#3F51B5]/20">
                              {subtractDays(30)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Claims Section */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Historial de Siniestros y Reclamos ({siniestros.filter(s => s.clienteId === activeClient360.id).length})</span>
              </h4>
              <div className="space-y-2.5">
                {siniestros
                  .filter((s) => s.clienteId === activeClient360.id)
                  .map((s) => (
                    <div key={s.id} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{s.titulo}</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-rose-100 text-rose-800">
                          {s.etapa}
                        </span>
                      </div>
                      <div className="text-slate-500">Reclamo #{s.numeroReclamo} • Fecha: {s.fechaEvento}</div>
                      <div className="text-slate-700 mt-1">{s.descripcion}</div>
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

