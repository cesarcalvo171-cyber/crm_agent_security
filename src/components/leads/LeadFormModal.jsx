import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { leadSchema } from '../../schemas/crmSchemas';
import { useCRM } from '../../context/CRMContext';
import { X, UserPlus, AlertCircle } from 'lucide-react';

export const LeadFormModal = ({ isOpen, onClose }) => {
  const { addLead, ramos } = useCRM();

  if (!isOpen) return null;

  const initialValues = {
    nombre: '',
    email: '',
    telefono: '',
    ramo: 'vehicular',
    primaEstimada: 1000,
    etapa: 'nuevo',
    notas: ''
  };

  const handleSubmit = (values, { resetForm }) => {
    addLead(values);
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center space-x-2">
            <UserPlus className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Registrar Nuevo Prospecto (Lead)</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={leadSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="p-6 space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Nombre Completo / Razón Social *
                </label>
                <Field
                  name="nombre"
                  type="text"
                  placeholder="Ej: Juan Pérez / Empresa S.A."
                  className={`w-full px-3.5 py-2.5 bg-slate-800/80 border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all ${
                    errors.nombre && touched.nombre
                      ? 'border-rose-500 ring-1 ring-rose-500'
                      : 'border-slate-700/80 focus:border-cyan-500'
                  }`}
                />
                <ErrorMessage name="nombre" component="div" className="text-rose-400 text-[11px] mt-1 flex items-center space-x-1" />
              </div>

              {/* Grid 2 cols: Email & Telefono */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Correo Electrónico *
                  </label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    className={`w-full px-3.5 py-2.5 bg-slate-800/80 border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.email && touched.email
                        ? 'border-rose-500 ring-1 ring-rose-500'
                        : 'border-slate-700/80 focus:border-cyan-500'
                    }`}
                  />
                  <ErrorMessage name="email" component="div" className="text-rose-400 text-[11px] mt-1" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    WhatsApp / Teléfono *
                  </label>
                  <Field
                    name="telefono"
                    type="text"
                    placeholder="+507 6000-0000"
                    className={`w-full px-3.5 py-2.5 bg-slate-800/80 border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.telefono && touched.telefono
                        ? 'border-rose-500 ring-1 ring-rose-500'
                        : 'border-slate-700/80 focus:border-cyan-500'
                    }`}
                  />
                  <ErrorMessage name="telefono" component="div" className="text-rose-400 text-[11px] mt-1" />
                </div>
              </div>

              {/* Grid 2 cols: Ramo & Prima Estimada */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Ramo de Seguro *
                  </label>
                  <Field
                    as="select"
                    name="ramo"
                    className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 transition-all"
                  >
                    {ramos.map((r) => (
                      <option key={r.id} value={r.id} className="bg-slate-900 text-white">
                        {r.nombre}
                      </option>
                    ))}
                  </Field>
                  <ErrorMessage name="ramo" component="div" className="text-rose-400 text-[11px] mt-1" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Prima Estimada ($) *
                  </label>
                  <Field
                    name="primaEstimada"
                    type="number"
                    placeholder="1200"
                    className={`w-full px-3.5 py-2.5 bg-slate-800/80 border rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none transition-all ${
                      errors.primaEstimada && touched.primaEstimada
                        ? 'border-rose-500 ring-1 ring-rose-500'
                        : 'border-slate-700/80 focus:border-cyan-500'
                    }`}
                  />
                  <ErrorMessage name="primaEstimada" component="div" className="text-rose-400 text-[11px] mt-1" />
                </div>
              </div>

              {/* Notas */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Notas de Seguimiento Inicial
                </label>
                <Field
                  as="textarea"
                  name="notas"
                  rows={3}
                  placeholder="Detalles sobre el interés del cliente, cobertura o vehículo..."
                  className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
                />
                <ErrorMessage name="notas" component="div" className="text-rose-400 text-[11px] mt-1" />
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all"
                >
                  Guardar Lead (Yup Validated)
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
