import React from 'react';
import { Note, Category } from '../types';
import { Heart, Archive, ArchiveRestore, Check, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface NoteCardProps {
  note: Note;
  category: Category;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  category,
  onEdit,
  onDelete,
  onToggleArchive,
  onToggleFavorite,
}) => {
  // Format creation date beautifully
  const formatTime = (isoString: string) => {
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
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg ${category?.color || 'bg-gray-100 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400'}`}>
            {category?.name || 'Uncategorized'}
          </span>
          <div className="flex items-center gap-1.5 text-gray-400 dark:text-zinc-500">
            <span className="text-[10px] font-semibold tracking-wider text-[#4A5D4E] dark:text-[#BFE982] bg-[#4A5D4E]/5 dark:bg-[#BFE982]/5 px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              Click to edit
            </span>
            <span className="text-[11px] font-medium font-sans">
              {formatTime(note.createdAt)}
            </span>
          </div>
        </div>

        {/* Optional Note Image attachment */}
        {note.imageUrl && (
          <div className="mb-4 rounded-xl overflow-hidden h-36 border border-gray-100 dark:border-zinc-800">
            <img
              src={note.imageUrl}
              alt={note.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Note Title */}
        <h4 className="text-xl font-display font-semibold italic text-[#1b1c1c] dark:text-zinc-100 tracking-tight mb-2 group-hover:text-[#4A5D4E] dark:group-hover:text-[#BFE982] transition-colors leading-snug">
          {note.title}
        </h4>

        {/* Note Content */}
        <p className="text-[13px] text-gray-500 dark:text-zinc-400 line-clamp-4 leading-relaxed mb-4">
          {note.content}
        </p>

        {/* Checkbox List preview */}
        {note.listItems && note.listItems.length > 0 && (
          <div className="space-y-1.5 mb-4 bg-[#f6f3f2]/40 dark:bg-zinc-800/20 p-2.5 rounded-xl border border-gray-100/60 dark:border-zinc-800/30">
            {note.listItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center ${item.checked ? 'bg-[#4A5D4E] border-[#4A5D4E] dark:bg-[#BFE982] dark:border-[#BFE982] text-white dark:text-zinc-900' : 'border-gray-300 dark:border-zinc-700'}`}>
                  {item.checked && <Check size={8} strokeWidth={4} />}
                </span>
                <span className={`text-xs ${item.checked ? 'line-through text-gray-400 dark:text-zinc-500' : 'text-gray-600 dark:text-zinc-300'}`}>
                  {item.text}
                </span>
              </div>
            ))}
            {note.listItems.length > 3 && (
              <p className="text-[10px] text-gray-400 dark:text-zinc-500 italic pl-5">+{note.listItems.length - 3} more items</p>
            )}
          </div>
        )}
      </div>

      {/* Action controls (Delete, Favorite, Archive) */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f0eded] dark:border-zinc-800 mt-4">
        {/* Status indicator / Favorite toggler */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(note.id);
            }}
            className={`p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer ${
              note.favorite ? 'text-red-500' : 'text-gray-300 dark:text-zinc-650'
            }`}
            title={note.favorite ? 'Unfavorite thought' : 'Favorite thought'}
          >
            <Heart size={16} fill={note.favorite ? 'currentColor' : 'none'} />
          </button>

          <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${note.status === 'Completed' ? 'bg-[#BFE982]/20 text-[#4A5D4E] dark:bg-[#4A5D4E]/20 dark:text-[#BFE982]' : 'bg-[#FE9358]/15 text-[#924a28] dark:bg-[#FE9358]/10 dark:text-[#FE9358]'}`}>
            {note.status}
          </span>
        </div>

        {/* Core CRUD utilities */}
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleArchive(note.id);
            }}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              note.status === 'Archived' ? 'text-[#D27D56] bg-[#D27D56]/5 hover:bg-[#D27D56]/10' : 'text-gray-400 dark:text-zinc-500 hover:text-[#D27D56] dark:hover:text-[#FE9358] hover:bg-[#D27D56]/5 dark:hover:bg-[#FE9358]/10'
            }`}
            title={note.status === 'Archived' ? 'Unarchive note' : 'Archive note'}
          >
            {note.status === 'Archived' ? <ArchiveRestore size={14} /> : <Archive size={14} />}
          </button>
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
