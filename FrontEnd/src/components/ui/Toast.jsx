import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, XCircle } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';

export const ToastContainer = () => {
  const { toast } = useNotifications();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    error: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-blue-400 shrink-0" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="pointer-events-auto flex items-center gap-3 bg-[#111827] border border-slate-700/80 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-lg text-slate-100 text-sm font-medium"
        >
          {icons[toast.type] || icons.info}
          <span>{toast.message}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
