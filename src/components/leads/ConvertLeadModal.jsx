import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { convertLeadSchema } from '../../schemas/crmSchemas';
import { useCRM } from '../../context/CRMContext';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ConvertLeadModal = ({ lead, isOpen, onClose }) => {
  const { convertLeadToClientAndPolicy, aseguradoras, ramos } = useCRM();

  if (!isOpen || !lead) return null;

  // Next year default date
  const today = new Date();
  const nextYear = new Date();
  nextYear.setFullYear(today.getFullYear() + 1);

  const initialValues = {
    tipoCliente: 'persona',
    identificacion: '8-800-1234',
    direccion: 'Ciudad de Panamá',
    numeroPoliza: `POL-${lead.ramo.toUpperCase()}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    aseguradora: aseguradoras[0] || 'SURA Seguros',
    itemAsegurado: `Póliza ${lead.ramo.toUpperCase()} - Cobertura Principal`,
    fechaInicio: today.toISOString().split('T')[0],
    fechaVencimiento: nextYear.toISOString().split('T')[0],
    montoPrima: lead.primaEstimada || 1200,
    frecuenciaPago: 'anual'
  };

  const handleSubmit = (values) => {
    convertLeadToClientAndPolicy(lead.id, values);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl shadow-cyan-500/10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">¡Cierre de Venta! Convertir Lead a Cliente y Póliza</h3>
              <p className="text-xs text-slate-400">Generación automática de expediente para {lead.nombre}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pre-filled data summary banner */}
        <div className="bg-slate-950/60 p-4 border-b border-slate-800 grid grid-cols-3 gap-2 text-xs">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Cliente</span>
            <span className="font-semibold text-cyan-300">{lead.nombre}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Ramo Solicitado</span>
            <span className="font-semibold text-white capitalize">
              {ramos.find(r => r.id === lead.ramo)?.nombre || lead.ramo}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-bold">Contacto</span>
            <span className="font-semibold text-slate-300">{lead.telefono}</span>
          </div>
        </div>

        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={convertLeadSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                1. Datos del Nuevo Expediente de Cliente
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Tipo de Cliente *
                  </label>
                  <Field
                    as="select"
                    name="tipoCliente"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="persona">Persona Natural</option>
                    <option value="empresa">Empresa / Razón Social</option>
                  </Field>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    DNI / RUC / Pasaporte *
                  </label>
                  <Field
                    name="identificacion"
                    type="text"
                    className={`w-full px-3 py-2 bg-slate-800/80 border rounded-xl text-xs text-white focus:outline-none ${
                      errors.identificacion && touched.identificacion ? 'border-rose-500' : 'border-slate-700 focus:border-cyan-500'
                    }`}
                  />
                  <ErrorMessage name="identificacion" component="div" className="text-rose-400 text-[11px] mt-0.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Dirección Física de Residencia / Empresa *
                </label>
                <Field
                  name="direccion"
                  type="text"
                  className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                />
                <ErrorMessage name="direccion" component="div" className="text-rose-400 text-[11px] mt-0.5" />
              </div>

              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider pt-2 mb-2">
                2. Datos de Emisión de la Póliza de Seguro
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Número de Póliza Emitido *
                  </label>
                  <Field
                    name="numeroPoliza"
                    type="text"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  />
                  <ErrorMessage name="numeroPoliza" component="div" className="text-rose-400 text-[11px] mt-0.5" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Compañía Aseguradora *
                  </label>
                  <Field
                    as="select"
                    name="aseguradora"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  >
                    {aseguradoras.map((a) => (
                      <option key={a} value={a} className="bg-slate-900">
                        {a}
                      </option>
                    ))}
                  </Field>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Fecha Inicio Vigencia *
                  </label>
                  <Field
                    name="fechaInicio"
                    type="date"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  />
                  <ErrorMessage name="fechaInicio" component="div" className="text-rose-400 text-[11px] mt-0.5" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Fecha Vencimiento (1 Año) *
                  </label>
                  <Field
                    name="fechaVencimiento"
                    type="date"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  />
                  <ErrorMessage name="fechaVencimiento" component="div" className="text-rose-400 text-[11px] mt-0.5" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Monto Final Prima ($) *
                  </label>
                  <Field
                    name="montoPrima"
                    type="number"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  />
                  <ErrorMessage name="montoPrima" component="div" className="text-rose-400 text-[11px] mt-0.5" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Frecuencia de Pago *
                  </label>
                  <Field
                    as="select"
                    name="frecuenciaPago"
                    className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700 rounded-xl text-xs text-white focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="anual">Anual Contado</option>
                    <option value="semestral">Semestral</option>
                    <option value="trimestral">Trimestral</option>
                    <option value="mensual">Mensual (Débito)</option>
                  </Field>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Emitir Póliza </span>
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
