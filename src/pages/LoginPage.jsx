import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { useNavigate } from 'react-router-dom';
import { Shield, User } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useCRM();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('agente'); // 'agente' | 'admin'
  const [email, setEmail] = useState('agente@aseguracrm.com');
  const [password, setPassword] = useState('123456');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    login(selectedRole);
    if (selectedRole === 'admin') {
      navigate('/admin');
    } else {
      navigate('/app/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#1A237E] flex items-center justify-center text-white font-black mx-auto shadow-md">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">AseguraCRM Enterprise</h1>
          <p className="text-xs text-slate-500">
            Plataforma de Gestión de Agentes, Pólizas y Siniestros
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('agente');
              setEmail('agente@aseguracrm.com');
            }}
            className={`py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all ${
              selectedRole === 'agente'
                ? 'bg-[#1A237E] text-white shadow-md font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Agente de Servicio</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedRole('admin');
              setEmail('admin@aseguracrm.com');
            }}
            className={`py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all ${
              selectedRole === 'admin'
                ? 'bg-[#2E7D32] text-white shadow-md font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Administrador</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Correo Electrónico Corporativo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1A237E] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#1A237E] focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-xl text-xs font-extrabold text-white transition-all shadow-md mt-2 ${
              selectedRole === 'admin'
                ? 'bg-[#2E7D32] hover:bg-[#388E3C]'
                : 'bg-[#1A237E] hover:bg-[#283593]'
            }`}
          >
            Ingresar al Sistema ({selectedRole === 'admin' ? 'Administración' : 'Panel de Agente'})
          </button>
        </form>

        <div className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
          Versión Corporativa Blanca • Primary: #FFFFFF & #1A237E
        </div>
      </div>
    </div>
  );
};
