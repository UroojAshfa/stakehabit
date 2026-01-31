import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText = 'Confirm', 
  cancelText = 'Cancel', 
  type = 'warning' 
}) {
  if (!isOpen) return null;

  const colors = {
    warning: {
      bg: 'bg-yellow-100',
      icon: 'text-yellow-600',
      button: 'bg-yellow-500 hover:bg-yellow-600'
    },
    danger: {
      bg: 'bg-red-100',
      icon: 'text-red-600',
      button: 'bg-red-500 hover:bg-red-600'
    },
    info: {
      bg: 'bg-blue-100',
      icon: 'text-blue-600',
      button: 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg'
    },
    success: {
      bg: 'bg-green-100',
      icon: 'text-green-600',
      button: 'bg-green-500 hover:bg-green-600'
    }
  };

  const { bg, icon, button } = colors[type] || colors.warning;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-fadeIn">
        <div className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center mx-auto mb-4`}>
          <AlertCircle className={`w-6 h-6 ${icon}`} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 text-center">{title}</h3>
        <p className="text-slate-600 mb-6 text-center">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 px-4 py-3 text-white rounded-xl font-semibold transition ${button}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}