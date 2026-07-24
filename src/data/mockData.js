export const INITIAL_RAMOS = [
  { id: 'vehicular', nombre: 'Vehicular', icono: 'Car', color: 'cyan', comisionBase: '15%' },
  { id: 'personal', nombre: 'Salud y Vida (Personal)', icono: 'HeartPulse', color: 'rose', comisionBase: '20%' },
  { id: 'empresarial', nombre: 'Empresarial / PyME', icono: 'Building2', color: 'amber', comisionBase: '18%' },
  { id: 'casa', nombre: 'Casa / Hogar', icono: 'Home', color: 'emerald', comisionBase: '15%' },
  { id: 'viajes', nombre: 'Asistencia en Viajes', icono: 'Plane', color: 'purple', comisionBase: '25%' },
];

export const INITIAL_ASEGURADORAS = [
  'AIG Seguros', 'SURA Seguros', 'Mapfre', 'AXA Seguros', 'Chubb', 'Qualitas'
];

export const INITIAL_LEADS = [
  {
    id: 'lead-101',
    nombre: 'Carlos Eduardo Mendoza',
    email: 'carlos.mendoza@email.com',
    telefono: '+507 6890-1234',
    ramo: 'vehicular',
    primaEstimada: 1250,
    etapa: 'cotizado',
    fechaCreacion: '2026-07-10',
    notas: 'Interesado en cobertura completa para Toyota Prado 2024. Solicita deducible bajo.',
    historial: [
      { fecha: '2026-07-10', accion: 'Lead creado desde formulario web' },
      { fecha: '2026-07-12', accion: 'Llamada de seguimiento realizada por Agente' },
      { fecha: '2026-07-15', accion: 'Cotización enviada de SURA y Mapfre' }
    ]
  },
  {
    id: 'lead-102',
    nombre: 'Constructora del Istmo S.A.',
    email: 'contacto@construistmo.com',
    telefono: '+507 399-8800',
    ramo: 'empresarial',
    primaEstimada: 8500,
    etapa: 'contactado',
    fechaCreacion: '2026-07-18',
    notas: 'Cotización para Póliza Todo Riesgo Construcción y Responsabilidad Civil Patronal.',
    historial: [
      { fecha: '2026-07-18', accion: 'Lead asignado a Agente Senior' }
    ]
  },
  {
    id: 'lead-103',
    nombre: 'Dra. Ana Lucía Fernández',
    email: 'dra.ana.fernandez@clinicamd.com',
    telefono: '+507 6554-9988',
    ramo: 'personal',
    primaEstimada: 3400,
    etapa: 'nuevo',
    fechaCreacion: '2026-07-22',
    notas: 'Consulta sobre seguro de gastos médicos mayores internacional.',
    historial: [
      { fecha: '2026-07-22', accion: 'Prospecto recibido por recomendación' }
    ]
  },
  {
    id: 'lead-104',
    nombre: 'Roberto Gómez Varela',
    email: 'roberto.gomez@gmail.com',
    telefono: '+507 6711-2233',
    ramo: 'casa',
    primaEstimada: 780,
    etapa: 'ganado',
    fechaCreacion: '2026-06-30',
    notas: 'Cierre de venta de póliza residencial para residencia en Costa del Este.',
    historial: [
      { fecha: '2026-07-02', accion: 'Venta cerrada y aprobada por cliente' }
    ]
  }
];

export const INITIAL_CLIENTES = [
  {
    id: 'cli-001',
    nombre: 'Ing. Fernando Castillo',
    tipoCliente: 'persona',
    identificacion: '8-765-4321',
    email: 'fernando.castillo@techcorp.com',
    telefono: '+507 6234-5678',
    direccion: 'Calle 50, Edificio Plaza Banistmo, Piso 14, Ciudad de Panamá',
    fechaRegistro: '2025-03-15',
    estado: 'activo'
  },
  {
    id: 'cli-002',
    nombre: 'Distribuidora Logística Global S.A.',
    tipoCliente: 'empresa',
    identificacion: '15569483-2-2021',
    email: 'operaciones@logisticaglobal.com',
    telefono: '+507 270-4500',
    direccion: 'Zona Libre de Colón, Manzana 12, Bodega 4',
    fechaRegistro: '2024-11-10',
    estado: 'activo'
  },
  {
    id: 'cli-003',
    nombre: 'Sofía María Morales',
    tipoCliente: 'persona',
    identificacion: '4-123-9876',
    email: 'sofia.morales@gmail.com',
    telefono: '+507 6901-4455',
    direccion: 'Altos del Golf, Casa #45, Panamá',
    fechaRegistro: '2025-08-01',
    estado: 'activo'
  }
];

export const INITIAL_POLIZAS = [
  {
    id: 'pol-501',
    clienteId: 'cli-001',
    numeroPoliza: 'POL-AUTO-2025-9921',
    ramo: 'vehicular',
    aseguradora: 'SURA Seguros',
    itemAsegurado: 'BMW X5 2024 (Placa DB4592)',
    fechaInicio: '2025-08-25',
    fechaVencimiento: '2026-08-25',
    montoPrima: 1850,
    frecuenciaPago: 'anual',
    estado: 'proxima_vencer',
    detalles: 'Cobertura Completa 100% Daño Propio, RC Terceros $50,000, Deducible $250.'
  },
  {
    id: 'pol-502',
    clienteId: 'cli-001',
    numeroPoliza: 'POL-MED-2025-0043',
    ramo: 'personal',
    aseguradora: 'AXA Seguros',
    itemAsegurado: 'Plan Gastos Médicos Colectivo Familiar',
    fechaInicio: '2026-01-10',
    fechaVencimiento: '2027-01-10',
    montoPrima: 3200,
    frecuenciaPago: 'mensual',
    estado: 'vigente',
    detalles: 'Red de hospitales privados, maternidad y cobertura internacional.'
  },
  {
    id: 'pol-503',
    clienteId: 'cli-002',
    numeroPoliza: 'POL-EMP-2024-8812',
    ramo: 'empresarial',
    aseguradora: 'Chubb',
    itemAsegurado: 'Flota Camiones Comercial (5 Unidades Isuzu)',
    fechaInicio: '2025-08-10',
    fechaVencimiento: '2026-08-10',
    montoPrima: 12400,
    frecuenciaPago: 'trimestral',
    estado: 'proxima_vencer',
    detalles: 'RC Carga peligrosa y colisión de transporte pesado.'
  },
  {
    id: 'pol-504',
    clienteId: 'cli-003',
    numeroPoliza: 'POL-HOG-2026-1102',
    ramo: 'casa',
    aseguradora: 'Mapfre',
    itemAsegurado: 'Residencia en Altos del Golf',
    fechaInicio: '2026-02-15',
    fechaVencimiento: '2027-02-15',
    montoPrima: 920,
    frecuenciaPago: 'anual',
    estado: 'vigente',
    detalles: 'Incendio, terremoto, inundación y robo de contenido hasta $80,000.'
  }
];

export const INITIAL_SINIESTROS = [
  {
    id: 'sin-901',
    polizaId: 'pol-501',
    clienteId: 'cli-001',
    numeroReclamo: 'REC-2026-0044',
    titulo: 'Colisión lateral en Vía España',
    fechaEvento: '2026-06-14',
    lugarEvento: 'Vía España frente a Iglesia del Carmen',
    descripcion: 'Tercero colisionó por alcance lateral al intentar cambiar de carril bruscamente. Daños en puerta izquierda y espejo retrovisor.',
    tercerosAfectados: 'Vehículo Hyundai Accent Placa BC1234 (Conductor: Luis Pérez)',
    montoEstimado: 1450,
    montoAprobado: 1350,
    prioridad: 'media',
    etapa: 'aprobado',
    ajustador: 'Lic. Martin Vasquez (SURA)',
    notas: 'Orden de taller emitida hacia Taller Autorizado Central. Deducible exonerado por RC de tercero.',
    fechaActualización: '2026-06-28'
  },
  {
    id: 'sin-902',
    polizaId: 'pol-501',
    clienteId: 'cli-001',
    numeroReclamo: 'REC-2026-0112',
    titulo: 'Rotura de parabrisas por impacto de piedra',
    fechaEvento: '2026-07-05',
    lugarEvento: 'Corredor Sur',
    descripcion: 'Piedra proyectada por camión de carga produjo fisura severa en el parabrisas delantero.',
    tercerosAfectados: 'N/A',
    montoEstimado: 480,
    montoAprobado: 0,
    prioridad: 'baja',
    etapa: 'evaluacion',
    ajustador: 'Soporte Express SURA',
    notas: 'Fotos enviadas a la aseguradora para aprobación de reemplazo de cristal.',
    fechaActualización: '2026-07-06'
  },
  {
    id: 'sin-903',
    polizaId: 'pol-503',
    clienteId: 'cli-002',
    numeroReclamo: 'REC-2026-0301',
    titulo: 'Volcadura leve de camión repartidor en Divisa',
    fechaEvento: '2026-07-19',
    lugarEvento: 'Carretera Interamericana, km 198',
    descripcion: 'El camión placa 8812-C resbaló por pavimento mojado. Daño estructural en contenedor y pérdida parcial de mercancía en tránsito.',
    tercerosAfectados: 'Daño a cerca perimetral de finca privada',
    montoEstimado: 6800,
    montoAprobado: 0,
    prioridad: 'alta',
    etapa: 'documentacion',
    ajustador: 'Ing. Roberto Thorne (Chubb)',
    notas: 'Esperando parte de tránsito definitivo y avalúo oficial de la carga dañada.',
    fechaActualización: '2026-07-21'
  }
];
