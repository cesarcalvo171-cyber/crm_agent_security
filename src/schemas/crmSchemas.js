import * as Yup from 'yup';

export const leadSchema = Yup.object().shape({
  nombre: Yup.string()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .required('El nombre completo del prospecto es obligatorio'),
  email: Yup.string()
    .email('Ingrese un correo electrónico válido')
    .required('El correo electrónico es obligatorio'),
  telefono: Yup.string()
    .matches(/^[0-9+--\s()]{7,15}$/, 'Ingrese un número de teléfono válido (WhatsApp)')
    .required('El teléfono/WhatsApp es obligatorio'),
  ramo: Yup.string()
    .required('Debe seleccionar el ramo de seguro de interés'),
  primaEstimada: Yup.number()
    .typeError('La prima debe ser un valor numérico')
    .positive('La prima debe ser mayor a 0')
    .required('Ingrese la prima estimada'),
  etapa: Yup.string()
    .default('nuevo'),
  notas: Yup.string()
    .max(500, 'Las notas no pueden superar 500 caracteres')
});

export const convertLeadSchema = Yup.object().shape({
  tipoCliente: Yup.string()
    .oneOf(['persona', 'empresa'], 'Seleccione un tipo de cliente válido')
    .required('El tipo de cliente es obligatorio'),
  identificacion: Yup.string()
    .min(5, 'La identificación (DNI/RUC) debe tener al menos 5 caracteres')
    .required('La identificación o DNI/RUC es obligatoria'),
  direccion: Yup.string()
    .required('La dirección física es obligatoria'),
  numeroPoliza: Yup.string()
    .required('El número de póliza emitido es obligatorio'),
  aseguradora: Yup.string()
    .required('Seleccione la compañía aseguradora'),
  fechaInicio: Yup.date()
    .required('La fecha de inicio de vigencia es obligatoria'),
  fechaVencimiento: Yup.date()
    .min(Yup.ref('fechaInicio'), 'La fecha de vencimiento debe ser posterior al inicio')
    .required('La fecha de vencimiento es obligatoria'),
  montoPrima: Yup.number()
    .positive('El monto debe ser positivo')
    .required('El monto final de la prima es obligatorio'),
  frecuenciaPago: Yup.string()
    .required('Seleccione la frecuencia de pago')
});

export const claimSchema = Yup.object().shape({
  polizaId: Yup.string()
    .required('Debe seleccionar la póliza afectada'),
  titulo: Yup.string()
    .min(4, 'El título del incidente debe tener al menos 4 caracteres')
    .required('El título o resumen del siniestro es obligatorio'),
  fechaEvento: Yup.date()
    .max(new Date(), 'La fecha del siniestro no puede ser futura')
    .required('La fecha del evento es obligatoria'),
  lugarEvento: Yup.string()
    .required('Especifique la ubicación/lugar del incidente'),
  descripcion: Yup.string()
    .min(10, 'Describa el incidente con al menos 10 caracteres')
    .required('La descripción detallada del evento es obligatoria'),
  montoEstimado: Yup.number()
    .typeError('El monto debe ser numérico')
    .min(0, 'El monto no puede ser negativo')
    .required('Ingrese un estimado monetario del daño o reclamo'),
  prioridad: Yup.string()
    .oneOf(['baja', 'media', 'alta', 'urgente'], 'Prioridad no válida')
    .required('Seleccione la prioridad del siniestro'),
  ajustador: Yup.string(),
  tercerosAfectados: Yup.string()
});

export const policySchema = Yup.object().shape({
  clienteId: Yup.string()
    .required('Debe seleccionar un cliente'),
  numeroPoliza: Yup.string()
    .required('El número de póliza es obligatorio'),
  ramo: Yup.string()
    .required('Seleccione el ramo de seguro'),
  aseguradora: Yup.string()
    .required('Seleccione la compañía aseguradora'),
  fechaInicio: Yup.date()
    .required('Fecha de inicio obligatoria'),
  fechaVencimiento: Yup.date()
    .required('Fecha de vencimiento obligatoria'),
  montoPrima: Yup.number()
    .positive('Debe ser un valor positivo')
    .required('Monto de prima obligatorio')
});
