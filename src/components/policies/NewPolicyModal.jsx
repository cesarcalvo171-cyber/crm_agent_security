import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { FilePlus, Save, X } from 'lucide-react';

export const NewPolicyModal = ({ initialClientId, isOpen, onClose }) => {
  const { clientes, ramos, aseguradoras, addPolicyForClient } = useCRM();

  const [formData, setFormData] = useState({
    clienteId: initialClientId || (clientes[0]?.id || ''),
    numeroPoliza: '',
    ramo: ramos[0]?.id || 'vehicular',
    aseguradora: aseguradoras[0] || 'SURA Seguros',
    itemAsegurado: '',
    fechaInicio: new Date().toISOString().split('T')[0],
    fechaVencimiento: '',
    montoPrima: '',
    frecuenciaPago: 'anual',
    detalles: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.clienteId || !formData.numeroPoliza || !formData.fechaVencimiento) return;
    addPolicyForClient(formData.clienteId, formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-[#E8EAF6] flex items-center justify-center text-[#1A237E]">
              <FilePlus className="w-4 h-4 text-[#1A237E]" />
            </div>
            <h3 className="font-bold text-sm text-slate-900">Emitir Nueva Póliza Directa</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Client Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Cliente *</label>
            <select
              name="clienteId"
              value={formData.clienteId}
              onChange={handleChange}
              disabled={!!initialClientId}
              required
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white disabled:opacity-70"
            >
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre} ({c.identificacion})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Número de Póliza *</label>
              <input
                type="text"
                name="numeroPoliza"
                placeholder="Ej: POL-AUTO-2026-99"
                value={formData.numeroPoliza}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ramo de Seguro *</label>
              <select
                name="ramo"
                value={formData.ramo}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              >
                {ramos.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Aseguradora Aliada *</label>
              <select
                name="aseguradora"
                value={formData.aseguradora}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              >
                {aseguradoras.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Item Asegurado</label>
              <input
                type="text"
                name="itemAsegurado"
                placeholder="Ej: Toyota Prado 2024 / Residencia"
                value={formData.itemAsegurado}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Fecha de Inicio *</label>
              <input
                type="date"
                name="fechaInicio"
                value={formData.fechaInicio}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Fecha de Vencimiento *</label>
              <input
                type="date"
                name="fechaVencimiento"
                value={formData.fechaVencimiento}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Monto Prima ($USD) *</label>
              <input
                type="number"
                step="0.01"
                name="montoPrima"
                placeholder="Ej: 1200.00"
                value={formData.montoPrima}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Frecuencia Pago</label>
              <select
                name="frecuenciaPago"
                value={formData.frecuenciaPago}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
              >
                <option value="anual">Anual</option>
                <option value="semestral">Semestral</option>
                <option value="trimestral">Trimestral</option>
                <option value="mensual">Mensual</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Detalles / Cobertura Especial</label>
            <textarea
              name="detalles"
              rows={2}
              placeholder="Detalles opcionales sobre coberturas o cláusulas..."
              value={formData.detalles}
              onChange={handleChange}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-[#1A237E] focus:bg-white"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#1A237E] hover:bg-[#283593] text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Emitir Póliza</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
