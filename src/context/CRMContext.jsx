import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_LEADS,
  INITIAL_CLIENTES,
  INITIAL_POLIZAS,
  INITIAL_SINIESTROS,
  INITIAL_RAMOS,
  INITIAL_ASEGURADORAS
} from '../data/mockData';

const CRMContext = createContext();

export const CRMProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'usr-1',
    nombre: 'Agente Carlos Mendoza',
    email: 'agente@aseguracrm.com',
    role: 'agente' // 'agente' | 'admin'
  });

  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [clientes, setClientes] = useState(INITIAL_CLIENTES);
  const [polizas, setPolizas] = useState(INITIAL_POLIZAS);
  const [siniestros, setSiniestros] = useState(INITIAL_SINIESTROS);
  const [ramos, setRamos] = useState(INITIAL_RAMOS);
  const [aseguradoras, setAseguradoras] = useState(INITIAL_ASEGURADORAS);
  const [toast, setToast] = useState(null);

  // Toast Notification helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Auth actions
  const login = (roleSelect = 'agente') => {
    if (roleSelect === 'admin') {
      setUser({
        id: 'adm-1',
        nombre: 'Administrador General',
        email: 'admin@aseguracrm.com',
        role: 'admin'
      });
      showToast('Sesión iniciada como Administrador');
    } else {
      setUser({
        id: 'usr-1',
        nombre: 'Agente Carlos Mendoza',
        email: 'agente@aseguracrm.com',
        role: 'agente'
      });
      showToast('Sesión iniciada como Agente Corredor');
    }
  };

  const logout = () => {
    setUser(null);
    showToast('Sesión cerrada correctamente');
  };

  // Lead Actions
  const addLead = (newLead) => {
    const leadObj = {
      ...newLead,
      id: `lead-${Date.now()}`,
      fechaCreacion: new Date().toISOString().split('T')[0],
      historial: [
        { fecha: new Date().toISOString().split('T')[0], accion: 'Lead registrado en el sistema' }
      ]
    };
    setLeads((prev) => [leadObj, ...prev]);
    showToast(`Lead "${leadObj.nombre}" creado exitosamente.`);
    return leadObj;
  };

  const updateLeadStage = (leadId, newStage) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id === leadId) {
          const updatedHistory = [
            ...lead.historial,
            { fecha: new Date().toISOString().split('T')[0], accion: `Etapa actualizada a ${newStage.toUpperCase()}` }
          ];
          return { ...lead, etapa: newStage, historial: updatedHistory };
        }
        return lead;
      })
    );
  };

  // Lead Conversion to Client & Policy
  const convertLeadToClientAndPolicy = (leadId, conversionData) => {
    const targetLead = leads.find((l) => l.id === leadId);
    if (!targetLead) return;

    // 1. Create Client
    const newClientId = `cli-${Date.now().toString().slice(-4)}`;
    const newClient = {
      id: newClientId,
      nombre: targetLead.nombre,
      tipoCliente: conversionData.tipoCliente || 'persona',
      identificacion: conversionData.identificacion,
      email: targetLead.email,
      telefono: targetLead.telefono,
      direccion: conversionData.direccion,
      fechaRegistro: new Date().toISOString().split('T')[0],
      estado: 'activo'
    };

    // 2. Create Policy
    const newPolicyId = `pol-${Date.now().toString().slice(-4)}`;
    const newPolicy = {
      id: newPolicyId,
      clienteId: newClientId,
      numeroPoliza: conversionData.numeroPoliza,
      ramo: targetLead.ramo,
      aseguradora: conversionData.aseguradora,
      itemAsegurado: conversionData.itemAsegurado || `Póliza ${targetLead.ramo.toUpperCase()}`,
      fechaInicio: conversionData.fechaInicio,
      fechaVencimiento: conversionData.fechaVencimiento,
      montoPrima: parseFloat(conversionData.montoPrima),
      frecuenciaPago: conversionData.frecuenciaPago || 'anual',
      estado: 'vigente',
      detalles: `Emitida por cierre de venta del Lead #${targetLead.id}`
    };

    // Update States
    setClientes((prev) => [newClient, ...prev]);
    setPolizas((prev) => [newPolicy, ...prev]);
    updateLeadStage(leadId, 'ganado');
    showToast(`Lead convertido: Cliente "${newClient.nombre}" y Póliza #${newPolicy.numeroPoliza} registrada.`);
  };

  // Add Incident / Claim
  const addSiniestro = (claimData) => {
    const targetPolicy = polizas.find((p) => p.id === claimData.polizaId);
    const claimNumber = `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newClaim = {
      id: `sin-${Date.now().toString().slice(-4)}`,
      polizaId: claimData.polizaId,
      clienteId: targetPolicy ? targetPolicy.clienteId : claimData.clienteId,
      numeroReclamo: claimNumber,
      titulo: claimData.titulo,
      fechaEvento: claimData.fechaEvento,
      lugarEvento: claimData.lugarEvento,
      descripcion: claimData.descripcion,
      tercerosAfectados: claimData.tercerosAfectados || 'N/A',
      montoEstimado: parseFloat(claimData.montoEstimado || 0),
      montoAprobado: 0,
      prioridad: claimData.prioridad || 'media',
      etapa: 'registrado',
      ajustador: claimData.ajustador || 'Por Asignar',
      notas: `Siniestro registrado el ${new Date().toLocaleDateString()}`,
      fechaActualización: new Date().toISOString().split('T')[0]
    };

    setSiniestros((prev) => [newClaim, ...prev]);
    showToast(`Reclamo #${newClaim.numeroReclamo} registrado.`);
    return newClaim;
  };

  // Change Claim / Incident Status
  const updateSiniestroEtapa = (siniestroId, newEtapa) => {
    setSiniestros((prev) =>
      prev.map((s) =>
        s.id === siniestroId
          ? {
              ...s,
              etapa: newEtapa,
              fechaActualización: new Date().toISOString().split('T')[0]
            }
          : s
      )
    );
    showToast(`Estado del reclamo actualizado a "${newEtapa.toUpperCase()}".`);
  };

  // Add new Insurance Company by Admin
  const addAseguradora = (nombreAseguradora) => {
    const cleanName = nombreAseguradora.trim();
    if (!cleanName) return;
    if (aseguradoras.includes(cleanName)) {
      showToast(`La aseguradora "${cleanName}" ya existe en el sistema.`, 'warning');
      return;
    }
    setAseguradoras((prev) => [...prev, cleanName]);
    showToast(`Compañía aseguradora "${cleanName}" agregada exitosamente.`);
  };

  return (
    <CRMContext.Provider
      value={{
        user,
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
        updateSiniestroEtapa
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
