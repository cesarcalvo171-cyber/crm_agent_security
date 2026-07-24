import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { claimSchema } from '../../schemas/crmSchemas';
import { useCRM } from '../../context/CRMContext';
import { X, AlertTriangle } from 'lucide-react';

export const ClientClaimFormModal = ({ client, isOpen, onClose }) => {
  const { addSiniestro, polizas } = useCRM();

  if (!isOpen || !client) return null;

  // Filter client's policies
  const clientPolicies = polizas.filter((p) => p.clienteId === client.id);

  const initialValues = {
    polizaId: clientPolicies[0]?.id || '',
    titulo: '',
    fechaEvento: new Date().toISOString().split('T')[0],
    lugarEvento: 'Ciudad de Panamá',
    descripcion: '',
    tercerosAfectados: '',
    ajustador: 'Lic. Asignado',
    montoEstimado: 500,
    prioridad: 'media'
  };

  const handleSubmit = (values, { resetForm }) => {
    addSiniestro({
      ...values,
      clienteId: client.id
    });
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Registrar Siniestro / Queja</h3>
              <p className="text-xs text-slate-500">Cliente: {client.nombre}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-800 p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formik Form */}
        <Formik
          initialValues={initialValues}
          validationSchema={claimSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Seleccionar Póliza Afectada */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Póliza Afectada del Cliente *
                </label>
                {clientPolicies.length > 0 ? (
                  <Field
                    as="select"
                    name="polizaId"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:outline-none ${
                      errors.polizaId && touched.polizaId ? 'border-rose-500' : 'border-slate-200 focus:border-[#1A237E]'
                    }`}
                  >
                    {clientPolicies.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.numeroPoliza} - {p.ramo.toUpperCase()} ({p.aseguradora})
                      </option>
                    ))}
                  </Field>
                ) : (
                  <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl">
                    Este cliente no posee pólizas registradas. Emita una póliza primero.
                  </div>
                )}
                <ErrorMessage name="polizaId" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
              </div>

              {/* Título o Resumen */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título o Resumen del Incidente / Queja *
                </label>
                <Field
                  name="titulo"
                  type="text"
                  placeholder="Ej: Colisión vehicular con daño a terceros / Rotura de tubería"
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none ${
                    errors.titulo && touched.titulo ? 'border-rose-500' : 'border-slate-200 focus:border-[#1A237E]'
                  }`}
                />
                <ErrorMessage name="titulo" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
              </div>

              {/* Fecha y Lugar Evento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fecha del Evento *
                  </label>
                  <Field
                    name="fechaEvento"
                    type="date"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:outline-none ${
                      errors.fechaEvento && touched.fechaEvento ? 'border-rose-500' : 'border-slate-200 focus:border-[#1A237E]'
                    }`}
                  />
                  <ErrorMessage name="fechaEvento" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lugar del Incidente *
                  </label>
                  <Field
                    name="lugarEvento"
                    type="text"
                    placeholder="Ubicación o Vía pública"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:border-[#1A237E] focus:outline-none"
                  />
                  <ErrorMessage name="lugarEvento" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
                </div>
              </div>

              {/* Descripción Detallada */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Descripción Detallada del Reclamo / Siniestro *
                </label>
                <Field
                  as="textarea"
                  name="descripcion"
                  rows={3}
                  placeholder="Describa cómo ocurrió el incidente, partes involucradas y observaciones..."
                  className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none ${
                    errors.descripcion && touched.descripcion ? 'border-rose-500' : 'border-slate-200 focus:border-[#1A237E]'
                  }`}
                />
                <ErrorMessage name="descripcion" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
              </div>

              {/* Grid 2 cols: Monto Estimado & Prioridad */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Monto Estimado Reclamado ($) *
                  </label>
                  <Field
                    name="montoEstimado"
                    type="number"
                    placeholder="1000"
                    className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl text-xs text-slate-900 focus:outline-none ${
                      errors.montoEstimado && touched.montoEstimado ? 'border-rose-500' : 'border-slate-200 focus:border-[#1A237E]'
                    }`}
                  />
                  <ErrorMessage name="montoEstimado" component="div" className="text-rose-600 text-[11px] mt-1 font-semibold" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Prioridad de Atención *
                  </label>
                  <Field
                    as="select"
                    name="prioridad"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:border-[#1A237E] focus:outline-none"
                  >
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente (Hospital/Ambulancia)</option>
                  </Field>
                </div>
              </div>

              {/* Ajustador Asignado / Perito */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Ajustador Asignado / Perito de Aseguradora (Opcional)
                </label>
                <Field
                  name="ajustador"
                  type="text"
                  placeholder="Ej: Lic. Martin Vasquez (SURA)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:border-[#1A237E] focus:outline-none"
                />
              </div>

              {/* Terceros Afectados */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Terceros Afectados / Daños a Propiedad Ajena (Opcional)
                </label>
                <Field
                  name="tercerosAfectados"
                  type="text"
                  placeholder="Nombre de tercero, teléfono o placa de otro auto"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:border-[#1A237E] focus:outline-none"
                />
              </div>

              {/* Submit buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || clientPolicies.length === 0}
                  className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-rose-600 hover:bg-rose-700 text-white shadow-md flex items-center space-x-2 transition-all"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Registrar Siniestro</span>
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
