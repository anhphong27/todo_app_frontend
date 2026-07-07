import React from 'react';
import { Note, Category } from '../types';
import { Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface NoteCardProps {
  note: Note;
  category?: Category;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  category,
  onEdit,
  onDelete,
}) => {
  // Format creation date beautifully
  const formatTime = (isoString: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffHours < 48) return 'Yesterday';

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onClick={() => onEdit(note)}
      className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-6 shadow-[0_4px_20px_rgba(210,125,86,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)] hover:border-[#4A5D4E]/20 dark:hover:border-[#BFE982]/20 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer"
    >
      <div>
        {/* Card Header (Category Badge and Timestamp / Edit Cue) */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400">
            {category?.name || 'Uncategorized'}
          </span>
          <div className="flex items-center gap-1.5 text-gray-400 dark:text-zinc-500">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A5D4E] dark:text-[#BFE982] bg-[#4A5D4E]/5 dark:bg-[#BFE982]/5 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Click to edit
            </span>
            <span className="text-[11px] font-medium font-sans">
              {formatTime(note.created_at)}
            </span>
          </div>
        </div>

        {/* Note Title */}
        <h4 className="text-xl font-display font-semibold italic text-[#1b1c1c] dark:text-zinc-100 tracking-tight mb-2 group-hover:text-[#4A5D4E] dark:group-hover:text-[#BFE982] transition-colors leading-snug">
          {note.title}
        </h4>

        {/* Note Content */}
        <p className="text-[13px] text-gray-500 dark:text-zinc-400 line-clamp-4 leading-relaxed mb-4">
          {note.description}
        </p>
      </div>

      {/* Action controls */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f0eded] dark:border-zinc-800 mt-4">
        {/* Status indicator */}
        <div className="flex items-center gap-1.5">
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${note.status === 'done' ? 'bg-[#BFE982]/20 text-[#4A5D4E] dark:bg-[#4A5D4E]/20 dark:text-[#BFE982]' : note.status === 'in_progress' ? 'bg-[#FE9358]/15 text-[#924a28] dark:bg-[#FE9358]/10 dark:text-[#FE9358]' : 'bg-gray-200 text-gray-600'}`}>
            {note.status.replace('_', ' ')}
          </span>
        </div>

        {/* Core CRUD utilities */}
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="p-1.5 text-gray-400 dark:text-zinc-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all cursor-pointer"
            title="Delete note"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
