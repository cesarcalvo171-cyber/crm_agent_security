import React, { createContext, useContext, useState, useEffect } from 'react';
import {supabase} from '../config/supabseCliente';

const CRMContext = createContext();

export const CRMProvider = ({ children }) => {
const [user, setUser] = useState(null); 
  // Estados de datos principales arrancar en vacío (Cargan de Supabase)
  const [leads, setLeads] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [polizas, setPolizas] = useState([]);
  const [siniestros, setSiniestros] = useState([]);
  const [ramos, setRamos] = useState([]);
  const [aseguradoras, setAseguradoras] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Registrar Evento en Bitácora de Auditoría en Supabase
  const logAuditEvent = async (action, entityType, entityId, details = {}) => {
    try {
      const payload = {
        user_id: user?.id || null,
        user_email: user?.email || 'sistema@aseguracrm.com',
        action,
        entity_type: entityType,
        entity_id: entityId ? String(entityId) : null,
        details: JSON.stringify(details),
        created_at: new Date().toISOString()
      };
      await supabase.from('audit_logs').insert(payload);
    } catch (err) {
      console.error('Error guardando auditoría:', err);
    }
  };

  // Consultar historial de auditoría desde Supabase
  const fetchAuditLogs = async () => {
    try {
      const { data, error } = await supabase
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setAuditLogs(data || []);
    } catch (err) {
      console.error('Error cargando auditoría:', err);
    }
  }; // ← Toast state corregido

  // Toast Notification helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Cargar datos reales desde Supabase al iniciar la app
  const fetchInitialData = async () => {
    setLoading(true);
    try {
      // A. Consultar Ramos y Aseguradoras
      const { data: ramosDB } = await supabase.from('ramos').select('*');
      const { data: aseguradorasDB } = await supabase.from('aseguradoras').select('*').eq('activa', true);

      if (ramosDB) setRamos(ramosDB);
      if (aseguradorasDB) setAseguradoras(aseguradorasDB.map(a => a.nombre));

      // B. Consultar Clientes
      const { data: clientesDB } = await supabase
        .from('clientes')
        .select('*')
        .is('deleted_at', null);

      if (clientesDB) {
        setClientes(clientesDB.map(c => ({
          id: c.id,
          nombre: c.nombre,
          tipoCliente: c.tipo_cliente,
          identificacion: c.identificacion,
          email: c.email,
          telefono: c.telefono,
          whatsapp_number: c.whatsapp_number,
          direccion: c.direccion,
          fechaRegistro: c.fecha_registro,
          estado: c.estado
        })));
      }

      // C. Consultar Leads
      const { data: leadsDB } = await supabase
        .from('leads')
        .select('*, leads_historial(*)')
        .is('deleted_at', null);

      if (leadsDB) {
        setLeads(leadsDB.map(l => ({
          id: l.id,
          nombre: l.nombre,
          email: l.email,
          telefono: l.telefono,
          ramo: l.ramo_id,
          primaEstimada: l.prima_estimada,
          etapa: l.etapa,
          notas: l.notas,
          fechaCreacion: l.fecha_creacion,
          historial: l.leads_historial || []
        })));
      }

      // D. Consultar Pólizas
      const { data: polizasDB } = await supabase
        .from('polizas')
        .select('*')
        .is('deleted_at', null);

      if (polizasDB) {
        setPolizas(polizasDB.map(p => ({
          id: p.id,
          clienteId: p.cliente_id,
          numeroPoliza: p.numero_poliza,
          ramo: p.ramo_id,
          aseguradora: p.aseguradora,
          itemAsegurado: p.item_asegurado,
          fechaInicio: p.fecha_inicio,
          fechaVencimiento: p.fecha_vencimiento,
          montoPrima: p.monto_prima,
          frecuenciaPago: p.frecuencia_pago,
          estado: p.estado,
          detalles: p.detalles
        })));
      }

      // E. Consultar Siniestros
      const { data: siniestrosDB } = await supabase
        .from('siniestros')
        .select('*')
        .is('deleted_at', null);

      if (siniestrosDB) {
        setSiniestros(siniestrosDB.map(s => ({
          id: s.id,
          polizaId: s.poliza_id,
          clienteId: s.cliente_id,
          numeroReclamo: s.numero_reclamo,
          titulo: s.titulo,
          fechaEvento: s.fecha_evento,
          lugarEvento: s.lugar_evento,
          descripcion: s.descripcion,
          tercerosAfectados: s.terceros_afectados,
          montoEstimado: s.monto_estimado,
          montoAprobado: s.monto_aprobado,
          prioridad: s.prioridad,
          etapa: s.etapa,
          ajustador: s.ajustador,
          notas: s.notas,
          fechaActualización: s.fecha_actualizacion
        })));
      }
    } catch (err) {
      console.error('Error cargando datos de Supabase:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // A. Cargar datos de tablas
    fetchInitialData();

    // B. Verificar si ya hay una sesión activa de Supabase Auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user);
      }
    });

    // C. Escuchar cambios de estado en tiempo real (login / logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await fetchUserProfile(session.user);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Iniciar sesion
  // Iniciar Sesión Real en Supabase Auth
  const login = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim()
      });

      // Si Supabase devuelve un error de credenciales incorrectas (400 Bad Request)
      if (error) {
        showToast(`Credenciales incorrectas: ${error.message}`, 'error');
        return { success: false, error: error.message };
      }

      if (data?.user) {
        const userProfile = await fetchUserProfile(data.user);
        showToast(`Bienvenido, ${userProfile?.nombre || 'Usuario'}`);
        return { success: true, user: userProfile };
      }
    } catch (err) { //  Aseguramos que la variable se llame "err"
      console.error('Error al iniciar sesión:', err);
      showToast('Error de autenticación. Verifica tus credenciales.', 'error');
      return { success: false, error: err.message };
    }
  };
  //cerras sesion
   const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      showToast('Sesión cerrada correctamente');
    } catch (err) {
      console.error('Error al cerrar sesión:', err);
    }
  };

  // Lead Actions (Persistente en Supabase)
  const addLead = async (newLead) => {
    try {
      const leadId = `lead-${Date.now().toString().slice(-4)}`;
      
      // Buscar que el ramo exista en la lista de ramos de Supabase
      const targetRamo = ramos.find((r) => r.id === newLead.ramo) || ramos[0];
      const validRamoId = targetRamo ? targetRamo.id : 'vehicular';

      const dbPayload = {
        id: leadId,
        nombre: newLead.nombre,
        email: newLead.email || null,
        telefono: newLead.telefono || null,
        ramo_id: validRamoId,
        prima_estimada: parseFloat(newLead.primaEstimada || 0),
        etapa: 'nuevo',
        notas: newLead.notas || '',
        fecha_creacion: new Date().toISOString().split('T')[0]
      };

      const { error } = await supabase.from('leads').insert(dbPayload);
      if (error) throw error;

      const leadObjReact = {
        ...newLead,
        id: leadId,
        fechaCreacion: dbPayload.fecha_creacion,
        historial: [
          { fecha: dbPayload.fecha_creacion, accion: 'Lead registrado en el sistema' }
        ]
      };

      setLeads((prev) => [leadObjReact, ...prev]);
      logAuditEvent('CREAR_LEAD', 'leads', leadId, { nombre: leadObjReact.nombre, ramo: validRamoId });
      showToast(`Lead "${leadObjReact.nombre}" guardado en Supabase.`);
      return leadObjReact;
    } catch (err) {
      console.error('Error creando lead:', err);
      showToast(`Error al guardar lead: ${err.message}`, 'error');
    }
  };

  const updateLeadStage = async (leadId, newStage) => {
    try {
      await supabase.from('leads').update({ etapa: newStage }).eq('id', leadId);
      setLeads((prev) =>
        prev.map((lead) => (lead.id === leadId ? { ...lead, etapa: newStage } : lead))
      );
    } catch (err) {
      console.error('Error al cambiar etapa:', err);
    }
  };

  // Lead Conversion to Client & Policy (En Supabase)
  const convertLeadToClientAndPolicy = async (leadId, conversionData) => {
    const targetLead = leads.find((l) => l.id === leadId);
    if (!targetLead) return;

    try {
      const newClientId = `cli-${Date.now().toString().slice(-4)}`;
      const newPolicyId = `pol-${Date.now().toString().slice(-4)}`;

      // 1. Insert Client
      const clientPayload = {
        id: newClientId,
        nombre: targetLead.nombre,
        tipo_cliente: conversionData.tipoCliente || 'persona',
        identificacion: conversionData.identificacion,
        email: targetLead.email,
        telefono: targetLead.telefono,
        whatsapp_number: targetLead.telefono?.replace(/\s+/g, '').replace(/-/g, ''),
        direccion: conversionData.direccion,
        fecha_registro: new Date().toISOString().split('T')[0],
        estado: 'activo'
      };

      const { error: clientError } = await supabase.from('clientes').insert(clientPayload);
      if (clientError) throw clientError;

      // Validar que el ramo exista en Supabase o usar fallback
      const validRamoObj = ramos.find((r) => r.id === targetLead.ramo) || ramos[0];
      const validRamoId = validRamoObj ? validRamoObj.id : 'vehicular';

      // 2. Insert Policy
      const policyPayload = {
        id: newPolicyId,
        cliente_id: newClientId,
        numero_poliza: conversionData.numeroPoliza,
        ramo_id: validRamoId,
        aseguradora: conversionData.aseguradora,
        item_asegurado: conversionData.itemAsegurado || `Póliza ${validRamoId.toUpperCase()}`,
        fecha_inicio: conversionData.fechaInicio,
        fecha_vencimiento: conversionData.fechaVencimiento,
        monto_prima: parseFloat(conversionData.montoPrima),
        frecuencia_pago: conversionData.frecuenciaPago || 'anual',
        estado: 'vigente',
        detalles: `Emitida por cierre del Lead #${targetLead.id}`
      };

      const { error: policyError } = await supabase.from('polizas').insert(policyPayload);
      if (policyError) throw policyError;

      // 3. Mark Lead as 'ganado'
      await supabase.from('leads').update({ etapa: 'ganado' }).eq('id', leadId);

      // Re-fetch
      fetchInitialData();
      showToast(`Lead convertido: Cliente y Póliza #${policyPayload.numero_poliza} guardados.`);
    } catch (err) {
      console.error('Error convirtiendo lead:', err);
      showToast(`Error en conversión: ${err.message}`, 'error');
    }
  };
    // Registrar Cliente Directo en Supabase
  const addClient = async (clientData) => {
    try {
      const newClientId = `cli-${Date.now().toString().slice(-4)}`;

      // Mapeamos a los nombres de columna de Supabase (snake_case)
      const dbPayload = {
        id: newClientId,
        nombre: clientData.nombre,
        tipo_cliente: clientData.tipoCliente || 'persona',
        identificacion: clientData.identificacion,
        email: clientData.email,
        telefono: clientData.telefono,
        whatsapp_number: clientData.whatsapp_number || clientData.telefono?.replace(/\s+/g, '').replace(/-/g, ''),
        direccion: clientData.direccion,
        fecha_registro: new Date().toISOString().split('T')[0],
        estado: 'activo'
      };

      // Inserción en Supabase
      const { error } = await supabase.from('clientes').insert(dbPayload);
      if (error) throw error;

      // Actualizamos estado de React
      const newClientReact = {
        id: newClientId,
        nombre: clientData.nombre,
        tipoCliente: clientData.tipoCliente || 'persona',
        identificacion: clientData.identificacion,
        email: clientData.email,
        telefono: clientData.telefono,
        whatsapp_number: dbPayload.whatsapp_number,
        direccion: clientData.direccion,
        fechaRegistro: dbPayload.fecha_registro,
        estado: 'activo'
      };

      setClientes((prev) => [newClientReact, ...prev]);
      logAuditEvent('CREAR_CLIENTE', 'clientes', newClientId, { nombre: clientData.nombre, email: clientData.email });
      showToast(`Cliente "${clientData.nombre}" registrado en Supabase.`);
      return newClientReact;
    } catch (err) {
      console.error('Error al registrar cliente:', err);
      showToast(`Error al registrar cliente: ${err.message}`, 'error');
    }
  };


  // Eliminar Cliente en Supabase
  const deleteClient = async (clientId, clientName) => {
    if (!window.confirm(`¿Estás seguro de eliminar al cliente "${clientName}"?`)) return;
    try {
      const { error } = await supabase.from('clientes').delete().eq('id', clientId);
      if (error) throw error;

      setClientes((prev) => prev.filter((c) => c.id !== clientId));
      logAuditEvent('ELIMINAR_CLIENTE', 'clientes', clientId, { nombre: clientName });
      showToast(`Cliente "${clientName}" eliminado.`);
    } catch (err) {
      console.error('Error al eliminar cliente:', err);
      showToast(`Error al eliminar: ${err.message}`, 'error');
    }
  };
  const fetchUserProfile = async (authUser) => {
    if(!authUser) {
      setUser(null);
      return null;
    }
    try{
      const{ data: profile}=await supabase
      .from ('profiles')
      .select('*')
      .eq('id', authUser.id)
      .single();

      const userFull={
        id: authUser.id,
        email: authUser.email,
        nombre: profile?.nombre|| authUser.user_metadata?.nombre || authUser.email,
        role: profile?.role || authUser.user_metadata?.role || 'agente'
      }

      setUser(userFull);
      return userFull;
    }catch(err){
      console.error('Error fetching user profile:', err);
      const userFallback={
        id: authUser.id,
        email: authUser.email,
        nombre: authUser.user_metadata?.nombre || authUser.email,
        role: authUser.user_metadata?.role || 'agente'
      };
      setUser(userFallback);
      return userFallback;
    }
  }

  // Add Incident / Claim
  const addSiniestro = async (claimData) => {
    try {
      const targetPolicy = polizas.find((p) => p.id === claimData.polizaId);
      const claimNumber = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const claimId = `sin-${Date.now().toString().slice(-4)}`;

      const validClienteId = targetPolicy ? targetPolicy.clienteId : (claimData.clienteId || clientes[0]?.id);
      const validPolizaId = claimData.polizaId || (polizas[0]?.id);

      const dbPayload = {
        id: claimId,
        poliza_id: validPolizaId,
        cliente_id: validClienteId,
        numero_reclamo: claimNumber,
        titulo: claimData.titulo,
        fecha_evento: claimData.fechaEvento || new Date().toISOString().split('T')[0],
        lugar_evento: claimData.lugarEvento || 'N/A',
        descripcion: claimData.descripcion || 'Sin descripción',
        terceros_afectados: claimData.tercerosAfectados || 'N/A',
        monto_estimado: parseFloat(claimData.montoEstimado || 0),
        prioridad: claimData.prioridad || 'media',
        etapa: 'registrado',
        ajustador: claimData.ajustador || 'Por Asignar',
        notas: claimData.notas || ''
      };

      const { error } = await supabase.from('siniestros').insert(dbPayload);
      if (error) throw error;

      fetchInitialData();
      showToast(`Reclamo #${claimNumber} guardado en Supabase.`);
    } catch (err) {
      console.error('Error registrando siniestro:', err);
      showToast(`Error al guardar siniestro: ${err.message}`, 'error');
    }
  };

  const updateSiniestroEtapa = async (siniestroId, newEtapa) => {
    try {
      await supabase.from('siniestros').update({ etapa: newEtapa }).eq('id', siniestroId);
      setSiniestros((prev) =>
        prev.map((s) => (s.id === siniestroId ? { ...s, etapa: newEtapa } : s))
      );
      showToast(`Estado del reclamo actualizado a "${newEtapa.toUpperCase()}".`);
    } catch (err) {
      console.error('Error actualizando estado siniestro:', err);
    }
  };

  // Update Client Data (en Supabase)
  const updateClient = async (clientId, updatedFields) => {
    try {
      const dbPayload = {
        nombre: updatedFields.nombre,
        tipo_cliente: updatedFields.tipoCliente,
        identificacion: updatedFields.identificacion,
        email: updatedFields.email,
        telefono: updatedFields.telefono,
        whatsapp_number: updatedFields.whatsapp_number || updatedFields.telefono?.replace(/\s+/g, '').replace(/-/g, ''),
        direccion: updatedFields.direccion,
        estado: updatedFields.estado,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('clientes')
        .update(dbPayload)
        .eq('id', clientId);

      if (error) throw error;

      setClientes((prev) =>
        prev.map((cli) => (cli.id === clientId ? { ...cli, ...updatedFields } : cli))
      );
      showToast('Datos del cliente actualizados en la base de datos.');
    } catch (err) {
      console.error('Error al actualizar cliente en Supabase:', err);
      showToast(`Error al guardar: ${err.message}`, 'error');
    }
  };

  // Add Direct Policy to Existing Client (en Supabase)
  const addPolicyForClient = async (clientId, policyData) => {
    try {
      const newPolicyId = `pol-${Date.now().toString().slice(-4)}`;

      const dbPayload = {
        id: newPolicyId,
        cliente_id: clientId,
        numero_poliza: policyData.numeroPoliza,
        ramo_id: policyData.ramo,
        aseguradora: policyData.aseguradora,
        item_asegurado: policyData.itemAsegurado || `Póliza ${policyData.ramo.toUpperCase()}`,
        fecha_inicio: policyData.fechaInicio,
        fecha_vencimiento: policyData.fechaVencimiento,
        monto_prima: parseFloat(policyData.montoPrima),
        frecuencia_pago: policyData.frecuenciaPago || 'anual',
        estado: 'vigente',
        detalles: policyData.detalles || 'Emitida directamente'
      };

      const { error } = await supabase.from('polizas').insert(dbPayload);
      if (error) throw error;

      const newPolicyReact = {
        id: newPolicyId,
        clienteId: clientId,
        numeroPoliza: policyData.numeroPoliza,
        ramo: policyData.ramo,
        aseguradora: policyData.aseguradora,
        itemAsegurado: dbPayload.item_asegurado,
        fechaInicio: policyData.fechaInicio,
        fechaVencimiento: policyData.fechaVencimiento,
        montoPrima: parseFloat(policyData.montoPrima),
        frecuenciaPago: policyData.frecuenciaPago,
        estado: 'vigente',
        detalles: dbPayload.detalles
      };

      setPolizas((prev) => [newPolicyReact, ...prev]);
      showToast(`Póliza #${policyData.numeroPoliza} registrada en Supabase.`);
      return newPolicyReact;
    } catch (err) {
      console.error('Error al emitir póliza en Supabase:', err);
      showToast(`Error al emitir póliza: ${err.message}`, 'error');
    }
  };

  // Update Policy (en Supabase)
  const updatePolicy = async (policyId, updatedFields) => {
    try {
      const dbPayload = {
        numero_poliza: updatedFields.numeroPoliza,
        ramo_id: updatedFields.ramo,
        aseguradora: updatedFields.aseguradora,
        item_asegurado: updatedFields.itemAsegurado,
        fecha_inicio: updatedFields.fechaInicio,
        fecha_vencimiento: updatedFields.fechaVencimiento,
        monto_prima: parseFloat(updatedFields.montoPrima),
        frecuencia_pago: updatedFields.frecuenciaPago,
        estado: updatedFields.estado,
        detalles: updatedFields.detalles,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('polizas')
        .update(dbPayload)
        .eq('id', policyId);

      if (error) throw error;

      setPolizas((prev) =>
        prev.map((pol) => (pol.id === policyId ? { ...pol, ...updatedFields } : pol))
      );
      showToast('Póliza actualizada en Supabase.');
    } catch (err) {
      console.error('Error al actualizar póliza en Supabase:', err);
      showToast(`Error al actualizar: ${err.message}`, 'error');
    }
  };

  // Add new Insurance Company (Admin only)
  const addAseguradora = async (nombreAseguradora) => {
    const cleanName = nombreAseguradora.trim();
    if (!cleanName) return;
    if (aseguradoras.includes(cleanName)) {
      showToast(`La aseguradora "${cleanName}" ya existe.`, 'error');
      return;
    }
    try {
      // INSERT real en la tabla aseguradoras de Supabase
      const { error } = await supabase
        .from('aseguradoras')
        .insert({ nombre: cleanName, activa: true });
      if (error) throw error;
      setAseguradoras((prev) => [...prev, cleanName]);
      showToast(`Compañía aseguradora "${cleanName}" guardada en Supabase.`);
    } catch (err) {
      console.error('Error al guardar aseguradora en Supabase:', err);
      showToast(`Error al guardar: ${err.message}`, 'error');
    }
  };
    // Actualizar Ramo en Supabase
  const updateRamo = async (ramoId, newCommission) => {
    try {
      const { error } = await supabase
        .from('ramos')
        .update({ comision_base: newCommission, updated_at: new Date().toISOString() })
        .eq('id', ramoId);

      if (error) throw error;

      setRamos((prev) =>
        prev.map((r) => (r.id === ramoId ? { ...r, comisionBase: newCommission } : r))
      );
      showToast('Porcentaje de comisión actualizado.');
    } catch (err) {
      console.error('Error al actualizar ramo:', err);
      showToast(`Error: ${err.message}`, 'error');
    }
  };

  // Eliminar Ramo (Soft Delete o Delete) en Supabase
  const deleteRamo = async (ramoId) => {
    if (!window.confirm('¿Estás seguro de eliminar este ramo de seguro?')) return;
    try {
      const { error } = await supabase.from('ramos').delete().eq('id', ramoId);
      if (error) throw error;

      setRamos((prev) => prev.filter((r) => r.id !== ramoId));
      showToast('Ramo eliminado de la configuración.');
    } catch (err) {
      console.error('Error al eliminar ramo:', err);
      showToast(`Error: ${err.message}`, 'error');
    }
  };
    // Agregar Nuevo Ramo de Seguro en Supabase
  const addRamo = async (newRamoObj) => {
    try {
      const cleanId = (newRamoObj.id || newRamoObj.nombre).toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+$/, '');
      const dbPayload = {
        id: cleanId,
        nombre: newRamoObj.nombre,
        icono: newRamoObj.icono || 'ShieldCheck',
        color: newRamoObj.color || 'slate',
        comision_base: newRamoObj.comisionBase || newRamoObj.comision_base || '18%'
      };

      // INSERT real en la tabla ramos de Supabase
      const { error } = await supabase.from('ramos').insert(dbPayload);
      if (error) throw error;

      setRamos((prev) => [...prev, { ...newRamoObj, comisionBase: dbPayload.comision_base }]);
      showToast(`Ramo "${newRamoObj.nombre}" guardado en Supabase.`);
    } catch (err) {
      console.error('Error al guardar ramo en Supabase:', err);
      showToast(`Error al guardar ramo: ${err.message}`, 'error');
    }
  };

  const deleteAseguradora = async (nombreAseguradora) => {
    if (!window.confirm(`¿Seguro de eliminar la aseguradora "${nombreAseguradora}"?`)) return;
    try {
      await supabase.from('aseguradoras').delete().eq('nombre', nombreAseguradora);
      setAseguradoras((prev) => prev.filter((a) => a !== nombreAseguradora));
      showToast(`Aseguradora "${nombreAseguradora}" eliminada.`);
    } catch (err) {
      console.error('Error al eliminar aseguradora:', err);
    }
  };
  return (
    <CRMContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        leads,
        setLeads,
        clientes,
        setClientes,
        polizas,
        setPolizas,
        siniestros,
        setSiniestros,
        ramos,
        setRamos,
        aseguradoras,
        setAseguradoras,
        addAseguradora,
        toast,
        showToast,
        addLead,
        updateLeadStage,
        convertLeadToClientAndPolicy,
        addSiniestro,
        updateSiniestroEtapa,
        updateClient,
        updatePolicy,
        addPolicyForClient,
        deleteRamo,
        updateRamo,
        deleteAseguradora,
        addRamo,
        fetchUserProfile,
        addClient,
        deleteClient,
        auditLogs,
        fetchAuditLogs,
        logAuditEvent
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM debe ser usado dentro de un CRMProvider');
  }
  return context;
};