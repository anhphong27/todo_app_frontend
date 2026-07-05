import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  targetName?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  targetName,
  confirmText = 'Confirm Delete',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 backdrop-blur-sm select-none"
          onClick={onCancel}
        >
          {/* Modal box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white dark:bg-[#181a18] border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-8 max-w-sm w-full text-center space-y-6 shadow-xl relative transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button matching checkout modal style */}
            <button
              onClick={onCancel}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <span className="text-xl font-sans">×</span>
            </button>

            {/* Content layout matching checkout modal */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-500 bg-red-50 dark:bg-red-950/20 px-3 py-1 rounded-full border border-red-100 dark:border-red-900/30">
                WARNING: DESTRUCTIVE ACTION
              </span>
              <h4 className="text-2xl font-display font-bold text-gray-800 dark:text-zinc-100 pt-2">{title}</h4>
              <p className="text-xs text-gray-400 dark:text-zinc-400 font-sans leading-relaxed">{message}</p>
            </div>

            {/* Target Details Box matching checkout item details layout */}
            {targetName && (
              <div className="bg-[#f6f3f2] dark:bg-zinc-900/50 rounded-xl p-4 flex justify-between items-center text-left border border-[#eae8e7]/50 dark:border-zinc-800/50">
                <div className="min-w-0 flex-1 pr-3">
                  <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-wider">Confirm Target</p>
                  <p className="text-xs font-semibold text-gray-700 dark:text-zinc-200 truncate">{targetName}</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-red-500 dark:text-red-400 shrink-0">
                  <AlertTriangle size={15} />
                </div>
              </div>
            )}

            {/* Action Buttons matching checkout layout */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={onCancel}
                className="flex-1 py-3 border border-[#eae8e7] dark:border-zinc-800 hover:bg-[#f6f3f2] dark:hover:bg-zinc-800/50 text-xs font-semibold text-gray-600 dark:text-zinc-300 rounded-xl transition-colors cursor-pointer"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md shadow-red-500/15 active:scale-[0.98]"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
