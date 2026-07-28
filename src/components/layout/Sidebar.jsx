import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCRM } from '../../context/CRMContext';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileCheck2,
  AlertTriangle,
  Settings,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell
} from 'lucide-react';

export const Sidebar = () => {
  const { leads, polizas, siniestros, user, logout } = useCRM();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const activeLeadsCount = leads.filter((l) => l.etapa !== 'ganado' && l.etapa !== 'perdido').length;
  const expiringPoliciesCount = polizas.filter((p) => p.estado === 'proxima_vencer').length;
  const openClaimsCount = siniestros.filter((s) => s.etapa !== 'aprobado' && s.etapa !== 'rechazado').length;

  const agentNavItems = [
    { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/app/leads', label: 'Prospectos (Leads)', icon: Users, badge: activeLeadsCount },
    { path: '/app/clientes', label: 'Clientes (Portafolio)', icon: Briefcase },
    { path: '/app/polizas', label: 'Pólizas en Cartera', icon: FileCheck2, badge: expiringPoliciesCount },
    { path: '/app/notificaciones', label: 'Notificaciones Renovación', icon: Bell },
    { path: '/app/siniestros', label: 'Reclamos y Siniestros', icon: AlertTriangle, badge: openClaimsCount },
  ];

  return (
    <aside
      className={`bg-[#1A237E] text-white flex flex-col shrink-0 min-h-screen transition-all duration-300 ease-in-out relative shadow-lg z-20 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-blue-900/60">
      
        <div className="flex items-center space-x-3 overflow-hidden">
          { !isCollapsed && (
              
          <div className="w-10 h-10 rounded-xl bg-white text-[#1A237E] font-black flex items-center justify-center shadow-md shrink-0">
            <Shield className="w-5 h-5 text-[#1A237E]" />
          </div>
            )
          }
          
          {!isCollapsed && (
            
            <div className="truncate">
              
              <span className="font-extrabold text-base tracking-tight text-white block leading-tight">
                AseguraCRM
              </span>
              <span className="block text-[10px] text-blue-200 font-semibold uppercase tracking-wider">
                Enterprise
              </span>
            </div>
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Ampliar Menú' : 'Colapsar Menú'}
          className="p-1.5 rounded-lg bg-blue-900/40 hover:bg-blue-800 text-blue-100 transition-colors border border-blue-800/60 shrink-0"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
        {!isCollapsed && (
          <div className="px-3 pb-2 text-[10px] font-bold text-blue-200 tracking-wider uppercase truncate">
            Navegación de Operaciones
          </div>
        )}

        {agentNavItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={({ isActive }) =>
                `w-full flex items-center justify-between py-3 rounded-xl text-xs font-semibold transition-all relative ${
                  isCollapsed ? 'px-3 justify-center' : 'px-3.5'
                } ${
                  isActive
                    ? 'bg-white text-[#1A237E] shadow-md font-bold'
                    : 'text-blue-100 hover:bg-blue-900/50 hover:text-white'
                }`
              }
            >
              <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3' }`}>
                <Icon className="w-5 h-5 shrink-0" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </div>

              {!isCollapsed && item.badge !== undefined && item.badge > 0 && (
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#2E7D32] text-white">
                  {item.badge}
                </span>
              )}

              {isCollapsed && item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#EF6C00] text-white text-[9px] font-black flex items-center justify-center border border-[#1A237E]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        {/* Admin Link */}
        {user?.role === 'admin' && (
          <div className="pt-4 border-t border-blue-900/60 mt-4">
            {!isCollapsed && (
              <div className="px-3 pb-2 text-[10px] font-bold text-blue-200 tracking-wider uppercase truncate">
                Administración
              </div>
            )}
            <NavLink
              to="/admin"
              title={isCollapsed ? 'Panel Administrativo' : undefined}
              className={({ isActive }) =>
                `w-full flex items-center py-3 rounded-xl text-xs font-semibold transition-all ${
                  isCollapsed ? 'px-3 justify-center' : 'px-3.5 space-x-3'
                } ${
                  isActive
                    ? 'bg-white text-[#1A237E] font-bold'
                    : 'text-blue-100 hover:bg-blue-900/50 hover:text-white'
                }`
              }
            >
              <Settings className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span>Panel Admin</span>}
            </NavLink>
          </div>
        )}
      </nav>

      {/* User Session Footer */}
      <div className="p-3 border-t border-blue-900/60 space-y-2">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3 px-1'}`}>
          <div
            title={user?.nombre}
            className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-700/60 flex items-center justify-center text-xs font-extrabold text-white shrink-0"
          >
            {user?.role === 'admin' ? 'AD' : 'AG'}
          </div>
          {!isCollapsed && (
            <div className="text-left overflow-hidden">
              <div className="text-xs font-bold text-white truncate">{user?.nombre || 'Usuario'}</div>
              <div className="text-[10px] text-blue-200 uppercase tracking-wider font-semibold">
                {user?.role === 'admin' ? 'Administrador' : 'Agente'}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={logout}
          title={isCollapsed ? 'Cerrar Sesión' : undefined}
          className={`w-full flex items-center justify-center bg-blue-900/50 hover:bg-rose-700 text-blue-100 hover:text-white border border-blue-800 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
            isCollapsed ? 'px-2' : 'space-x-2'
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span>Cerrar Sesión</span>}
        </button>
      </div>
    </aside>
  );
};
