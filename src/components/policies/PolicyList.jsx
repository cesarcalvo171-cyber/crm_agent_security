import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { NewPolicyModal } from './NewPolicyModal';
import { EditPolicyModal } from './EditPolicyModal';
import {
  Clock,
  ShieldCheck,
  Search,
  PlusCircle,
  Edit2
} from 'lucide-react';

export const PolicyList = () => {
  const { polizas, clientes, ramos } = useCRM();
  const [selectedBranch, setSelectedBranch] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [isNewPolicyOpen, setIsNewPolicyOpen] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);

  const filteredPolicies = polizas.filter((p) => {
    const matchesBranch = selectedBranch === 'todos' || p.ramo === selectedBranch;
    const matchesSearch =
      p.numeroPoliza.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.aseguradora.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesBranch && matchesSearch;
  });

  const getBranchBadge = (ramoId) => {
    return (
      <span className="inline-block px-2.5 py-1 rounded-md bg-yellow-100 border border-slate-200 text-black uppercase font-bold text-[10px] tracking-wider">
        {ramoId}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Gestión de Pólizas y Renovaciones</span>
            <span className="text-xs px-2.5 py-0.5 rounded-lg bg-[#E8EAF6] text-[#1A237E] font-bold border border-[#3F51B5]/20">
              {polizas.length} Pólizas en Cartera
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Visualiza vigencias por ramos (Vehicular, Personal, Empresarial, Casa, Viajes) y semáforo de vencimientos.
          </p>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center space-x-3">
          <div className="relative w-48 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar póliza o aseguradora..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#1A237E]"
            />
          </div>
          <button
            onClick={() => setIsNewPolicyOpen(true)}
            className="bg-[#1A237E] hover:bg-[#283593] text-white text-xs px-4 py-2 rounded-xl font-extrabold transition-all flex items-center space-x-1.5 shadow-sm shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Emitir Póliza</span>
          </button>
        </div>
      </div>

      {/* Branch Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedBranch('todos')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
            selectedBranch === 'todos'
              ? 'bg-[#1A237E] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          Todos los Ramos
        </button>
        {ramos.map((r) => (
          <button
            key={r.id}
            onClick={() => setSelectedBranch(r.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center space-x-1.5 ${
              selectedBranch === r.id
                ? 'bg-[#E8EAF6] text-[#1A237E] border border-[#3F51B5]/30 font-bold'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <span>{r.nombre}</span>
          </button>
        ))}
      </div>

      {/* Policies Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Póliza / Ramo</th>
                <th className="py-3.5 px-5">Cliente Titular</th>
                <th className="py-3.5 px-5">Aseguradora</th>
                <th className="py-3.5 px-5">Vigencia / Vencimiento</th>
                <th className="py-3.5 px-5">Prima Anual</th>
                <th className="py-3.5 px-5">Estado / Semáforo</th>
                <th className="py-3.5 px-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredPolicies.map((p) => {
                const client = clientes.find((c) => c.id === p.clienteId);
                const isExpiring = p.estado === 'proxima_vencer';

                return (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900 text-sm">{p.numeroPoliza}</div>
                      <div className="mt-0.5">{getBranchBadge(p.ramo)}</div>
                    </td>

                    <td className="py-4 px-5">
                      <div className="font-semibold text-slate-800">{client?.nombre || 'Cliente Registrado'}</div>
                      <div className="text-[10px] text-slate-400">{client?.identificacion}</div>
                    </td>

                    <td className="py-4 px-5">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-semibold">
                        {p.aseguradora}
                      </span>
                    </td>

                    <td className="py-4 px-5">
                      <div className="text-slate-600">{p.fechaInicio} al <strong className="text-slate-900">{p.fechaVencimiento}</strong></div>
                      <div className="text-[10px] text-slate-400 capitalize">Pago: {p.frecuenciaPago}</div>
                    </td>

                    <td className="py-4 px-5">
                      <div className="font-extrabold text-[#2E7D32] text-sm">
                        ${p.montoPrima.toLocaleString()}
                      </div>
                    </td>

                    <td className="py-4 px-5">
                      {isExpiring ? (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#FFF3E0] text-[#EF6C00] border border-[#FF9800]/40 animate-pulse">
                          <Clock className="w-3 h-3" />
                          <span>Próxima Vencer (&lt;30d)</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E8F5E9] text-[#2E7D32] border border-[#4CAF50]/30">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Vigente</span>
                        </span>
                      )}
                    </td>

                    <td className="py-4 px-5 text-right">
                      <button
                        onClick={() => setEditingPolicy(p)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-[#1A237E] text-slate-600 hover:text-white transition-colors"
                        title="Editar Póliza"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Policy Modal */}
      {isNewPolicyOpen && (
        <NewPolicyModal
          isOpen={isNewPolicyOpen}
          onClose={() => setIsNewPolicyOpen(false)}
        />
      )}

      {/* Edit Policy Modal */}
      {editingPolicy && (
        <EditPolicyModal
          policy={editingPolicy}
          isOpen={!!editingPolicy}
          onClose={() => setEditingPolicy(null)}
        />
      )}
    </div>
  );
};
