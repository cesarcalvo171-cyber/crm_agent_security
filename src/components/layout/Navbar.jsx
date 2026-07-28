import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { PlusCircle, UserPlus } from 'lucide-react';
import { NewClientModal } from '../clients/NewClientModal';

export const Navbar = ({ onOpenNewLeadModal }) => {
  const { user } = useCRM();
  const [isNewClientOpen, setIsNewClientOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm">
      {/* Indicador de Rol */}
      <div className="flex items-center space-x-3">
        <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider bg-slate-100 border border-slate-200 text-slate-700">
          {user?.role === 'admin' ? 'Modo Administrador' : 'Modo Agente de Servicio'}
        </span>
      </div>

      {/* Botones de Acción Rápida en Navbar */}
      <div className="flex items-center space-x-3">
        {/* Botón Nuevo Lead */}
        <button
          onClick={onOpenNewLeadModal}
          className="flex items-center space-x-1.5 bg-[#1A237E] hover:bg-[#283593] text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Nuevo Lead</span>
        </button>

        {/* Botón Registrar Cliente Directo */}
        <button
          onClick={() => setIsNewClientOpen(true)}
          className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Registrar Cliente</span>
        </button>
      </div>

      {/* Modal para Registrar Cliente Directo */}
      {isNewClientOpen && (
        <NewClientModal
          isOpen={isNewClientOpen}
          onClose={() => setIsNewClientOpen(false)}
        />
      )}
    </header>
  );
};