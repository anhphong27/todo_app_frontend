import React from 'react';
import { Note, Category } from '../types';
import { Heart, Edit2, Trash2, Archive, ArchiveRestore, Check, AlertCircle } from 'lucide-react';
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

    // Return e.g., "Oct 12"
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Assign badge bg colors depending on category
  const getBadgeStyle = (catId: string) => {
    switch (catId) {
      case 'cat-journal':
        return 'bg-[#FE9358]/15 text-[#924a28]';
      case 'cat-ideas':
        return 'bg-[#BFE982]/25 text-[#4A5D4E]';
      case 'cat-work':
        return 'bg-[#D27D56]/15 text-[#783615]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-[#fcfaf9] border border-[#eae8e7] rounded-[24px] p-6 shadow-[0_4px_20px_rgba(210,125,86,0.02)] hover:shadow-[0_12px_32px_rgba(210,125,86,0.06)] hover:border-[#4A5D4E]/20 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden group"
    >
      <div>
        {/* Card Header (Category Badge and Timestamp) */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${getBadgeStyle(category?.id)}`}>
            {category?.name || 'Uncategorized'}
          </span>
          <span className="text-[11px] font-medium text-gray-400 font-sans">
            {formatTime(note.createdAt)}
          </span>
        </div>

        {/* Optional Note Image attachment */}
        {note.imageUrl && (
          <div className="mb-4 rounded-xl overflow-hidden h-36 border border-gray-100">
            <img
              src={note.imageUrl}
              alt={note.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Note Title */}
        <h4 className="text-xl font-display font-semibold italic text-[#1b1c1c] tracking-tight mb-2 group-hover:text-[#4A5D4E] transition-colors leading-snug">
          {note.title}
        </h4>

        {/* Note Content */}
        <p className="text-[13px] text-gray-500 line-clamp-4 leading-relaxed mb-4">
          {note.content}
        </p>

        {/* Checkbox List preview */}
        {note.listItems && note.listItems.length > 0 && (
          <div className="space-y-1.5 mb-4 bg-[#f6f3f2]/40 p-2.5 rounded-xl border border-gray-100/60">
            {note.listItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <span className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center ${item.checked ? 'bg-[#4A5D4E] border-[#4A5D4E] text-white' : 'border-gray-300'}`}>
                  {item.checked && <Check size={8} strokeWidth={4} />}
                </span>
                <span className={`text-xs ${item.checked ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                  {item.text}
                </span>
              </div>
            ))}
            {note.listItems.length > 3 && (
              <p className="text-[10px] text-gray-400 italic pl-5">+{note.listItems.length - 3} more items</p>
            )}
          </div>
        )}
      </div>

      {/* Action controls (Edit, Delete, Favorite, Archive) */}
      <div className="flex items-center justify-between pt-3 border-t border-[#f0eded] mt-4">
        {/* Status indicator / Favorite toggler */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onToggleFavorite(note.id)}
            className={`p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer ${
              note.favorite ? 'text-red-500' : 'text-gray-300'
            }`}
            title={note.favorite ? 'Unfavorite thought' : 'Favorite thought'}
          >
            <Heart size={16} fill={note.favorite ? 'currentColor' : 'none'} />
          </button>

          <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${note.status === 'Completed' ? 'bg-[#BFE982]/20 text-[#4A5D4E]' : 'bg-[#FE9358]/15 text-[#924a28]'}`}>
            {note.status}
          </span>
        </div>

        {/* Core CRUD utilities */}
        <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-gray-400 hover:text-[#4A5D4E] hover:bg-[#4A5D4E]/5 rounded-lg transition-all cursor-pointer"
            title="Edit note"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => onToggleArchive(note.id)}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              note.status === 'Archived' ? 'text-[#D27D56] bg-[#D27D56]/5 hover:bg-[#D27D56]/10' : 'text-gray-400 hover:text-[#D27D56] hover:bg-[#D27D56]/5'
            }`}
            title={note.status === 'Archived' ? 'Unarchive note' : 'Archive note'}
          >
            {note.status === 'Archived' ? <ArchiveRestore size={14} /> : <Archive size={14} />}
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
            title="Delete note"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
