import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { Toast } from '../components/common/Toast';
import { useCRM } from '../context/CRMContext';
import { Dashboard } from '../components/dashboard/Dashboard';
import { LeadKanban } from '../components/leads/LeadKanban';
import { LeadFormModal } from '../components/leads/LeadFormModal';
import { ClientList } from '../components/clients/ClientList';
import { ClientClaimFormModal } from '../components/clients/ClientClaimFormModal';
import { PolicyList } from '../components/policies/PolicyList';
import { ClaimList } from '../components/claims/ClaimList';
import { RenewalNotificationsView } from '../components/renewals/RenewalNotificationsView';

export const AgentDashboardPage = () => {
  const { toast, clientes, user } = useCRM();
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const firstClient = clientes[0] || null;

  return (
    <div className="flex h-screen bg-[#f8f9fa] text-slate-900 overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar onOpenNewLeadModal={() => setIsLeadModalOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
          <Routes>
            <Route
              path="dashboard"
              element={
                <Dashboard
                  onOpenNewLeadModal={() => setIsLeadModalOpen(true)}
                  onOpenNewClaimModal={() => setIsClaimModalOpen(true)}
                />
              }
            />
            <Route
              path="leads"
              element={<LeadKanban onOpenNewLeadModal={() => setIsLeadModalOpen(true)} />}
            />
            <Route path="clientes" element={<ClientList />} />
            <Route path="polizas" element={<PolicyList />} />
            <Route path="notificaciones" element={<RenewalNotificationsView />} />
            <Route
              path="siniestros"
              element={<ClaimList onOpenNewClaimModal={() => setIsClaimModalOpen(true)} />}
            />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Routes>
        </main>
      </div>

      <LeadFormModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />

      {firstClient && (
        <ClientClaimFormModal
          client={firstClient}
          isOpen={isClaimModalOpen}
          onClose={() => setIsClaimModalOpen(false)}
        />
      )}

      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
};
