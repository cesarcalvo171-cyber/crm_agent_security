import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { Search, PlusCircle } from 'lucide-react';

export const Navbar = ({ onOpenNewLeadModal }) => {
  const { user } = useCRM();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-end shadow-sm">
   

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Quick New Lead Button */}
        <button
          onClick={onOpenNewLeadModal}
          className="hidden sm:flex items-center space-x-2 bg-[#1A237E] hover:bg-[#283593] text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Nuevo Lead</span>
        </button>

        {/* Current Active User Profile Badge */}
        <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
          <span className="px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider bg-slate-100 border border-slate-200 text-slate-700">
            {user?.role === 'admin' ? 'Modo Administrador' : 'Modo Agente de Servicio'}
          </span>
        </div>
      </div>
    </header>
  );
};
