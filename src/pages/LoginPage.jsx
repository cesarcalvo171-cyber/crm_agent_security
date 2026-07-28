import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCRM } from '../context/CRMContext';
import { Shield, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export const LoginPage = () => {
  const { login, user } = useCRM();
  const navigate = useNavigate();

  // Estados del formulario (inputs vacíos)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Si ya hay una sesión iniciada, redirige automáticamente según su Rol
  if (user) {
    if (user.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/app/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setSubmitting(true);
    try {
      // Llamamos a la función asíncrona de login real en Supabase
      const result = await login(email, password);

      if (result && result.success) {
        // Redirección inteligente tras éxito según el rol retornado
        if (result.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/app/dashboard');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Fondo con luz decorativa */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Logo Corporativo */}
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-white text-[#1A237E] font-black flex items-center justify-center shadow-xl">
            <Shield className="w-7 h-7 text-[#1A237E]" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight leading-tight">
              AseguraCRM
            </h1>
            <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest block">
              Plataforma Corporativa de Seguros
            </span>
          </div>
        </div>

        <h2 className="text-center text-sm font-semibold text-slate-400 mb-6">
          Ingresa tus credenciales para acceder al portal
        </h2>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-white border border-slate-200 py-8 px-6 shadow-2xl rounded-3xl sm:px-10 space-y-6">
          {/* Formulario Limpio */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> Correo Electrónico
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@aseguracrm.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-slate-400" /> Contraseña
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1A237E] hover:bg-[#283593] text-white text-xs py-3.5 rounded-xl font-extrabold transition-all flex items-center justify-center space-x-2 shadow-md disabled:opacity-50"
            >
              <span>{submitting ? 'Verificando en Supabase Auth...' : 'Iniciar Sesión'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <span className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Conexión segura SSL con Supabase Auth
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};