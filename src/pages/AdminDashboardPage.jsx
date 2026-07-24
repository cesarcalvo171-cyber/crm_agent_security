import React from 'react';
import { Navigate } from 'react-router-dom';
import { useCRM } from '../context/CRMContext';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { Toast } from '../components/common/Toast';
import { AdminPanel } from '../components/admin/AdminPanel';

export const AdminDashboardPage = () => {
  const { user, toast } = useCRM();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/app/dashboard" replace />;
  }

  return (
    <div className="flex h-screen bg-[#f8f9fa] text-slate-900 overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar onOpenNewLeadModal={() => {}} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
          <AdminPanel />
        </main>
      </div>

      <Toast toast={toast} onClose={() => {}} />
    </div>
  );
};
