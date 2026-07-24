import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-slate-900 border border-slate-700/80 text-white px-5 py-4 rounded-xl shadow-2xl backdrop-blur-md animate-bounce-short">
      {isSuccess ? (
        <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
      ) : (
        <AlertCircle className="w-6 h-6 text-amber-400 shrink-0" />
      )}
      <span className="text-sm font-medium text-slate-100">{toast.message}</span>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors ml-3"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
