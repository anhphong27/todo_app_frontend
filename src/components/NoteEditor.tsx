import React, { useState, useEffect, useRef } from 'react';
import { Note, Category, NoteStatus } from '../types';
import { motion } from 'motion/react';

interface NoteEditorProps {
  categories: Category[];
  selectedCategoryId: number | null;
  editingNote: Note | null;
  onSaveNote: (noteData: {
    title: string;
    description: string;
    category: number | null;
    status: NoteStatus;
  }) => void;
  onCancelEdit?: () => void;
  noteLimitReached: boolean;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  categories,
  selectedCategoryId,
  editingNote,
  onSaveNote,
  onCancelEdit,
  noteLimitReached,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [catId, setCatId] = useState<number | ''>('');
  const [status, setStatus] = useState<NoteStatus>('pending');

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea to fit text length + extra spacing
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.max(150, textarea.scrollHeight) + 40}px`;
    }
  }, [description]);

  // Sync state with editing note
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setDescription(editingNote.description);
      setCatId(editingNote.category || '');
      setStatus(editingNote.status);
    } else {
      setTitle('');
      setDescription('');
      setCatId(selectedCategoryId || (categories[0]?.id || ''));
      setStatus('pending');
    }
  }, [editingNote, selectedCategoryId, categories]);

  const handleSave = () => {
    if (!title.trim() && !description.trim()) return;
    onSaveNote({
      title: title.trim() || 'Untitled Thought',
      description: description.trim(),
      category: typeof catId === 'number' ? catId : null,
      status,
    });
    if (!editingNote) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div className="bg-[#fcfaf9] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-[24px] p-6 shadow-[0_8px_30px_rgb(210,125,86,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] relative max-h-[80vh] flex flex-col transition-all duration-300">
      {/* Absolute background accent mimicking the top-right highlight */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#BFE982]/15 dark:bg-[#BFE982]/5 rounded-full blur-2xl pointer-events-none" />

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 relative z-10">
        {/* Note Editor Header Inputs */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Note Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-3xl font-display font-bold italic text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-650 bg-transparent border-none focus:outline-none focus:ring-0"
          />

          <textarea
            ref={textareaRef}
            placeholder="Start writing..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm text-gray-700 dark:text-zinc-300 placeholder-gray-400 dark:placeholder-zinc-650 bg-transparent border-none focus:outline-none focus:ring-0 resize-none font-sans overflow-hidden"
          />
        </div>
      </div>

      <hr className="border-[#f0eded] dark:border-zinc-800 mb-4 relative z-10" />

      {/* Editor Controls Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
        {/* Left Action Icons */}
        <div className="flex items-center gap-3">
          {/* Dynamic Category Selector */}
          <div className="flex items-center gap-1.5 border-l border-gray-200 dark:border-zinc-800 pl-3.5">
            <span className="text-xs text-gray-400 dark:text-zinc-500">Category:</span>
            <select
              value={catId}
              onChange={(e) => setCatId(e.target.value ? Number(e.target.value) : '')}
              className="text-xs font-semibold bg-transparent dark:bg-zinc-900 border-none text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-0 cursor-pointer hover:text-[#4A5D4E] dark:hover:text-[#BFE982]"
            >
              <option value="">Uncategorized</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id} className="dark:bg-zinc-900">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Selector */}
          <div className="flex items-center gap-1.5 border-l border-gray-200 dark:border-zinc-800 pl-3.5">
            <span className="text-xs text-gray-400 dark:text-zinc-500">Status:</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as NoteStatus)}
              className="text-xs font-semibold bg-transparent dark:bg-zinc-900 border-none text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-0 cursor-pointer hover:text-[#4A5D4E] dark:hover:text-[#BFE982]"
            >
              <option value="pending" className="dark:bg-zinc-900">Pending</option>
              <option value="in_progress" className="dark:bg-zinc-900">In Progress</option>
              <option value="done" className="dark:bg-zinc-900">Done</option>
            </select>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2">
          {onCancelEdit && (
            <button
              onClick={onCancelEdit}
              className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-zinc-400 hover:text-gray-700 dark:hover:text-zinc-200 cursor-pointer transition-colors"
            >
              Cancel
            </button>
          )}

          <motion.button
            onClick={handleSave}
            disabled={noteLimitReached && !editingNote}
            className={`px-6 py-2 text-sm font-semibold rounded-full text-white cursor-pointer transition-all ${noteLimitReached && !editingNote
                ? 'bg-gray-300 dark:bg-zinc-700 dark:text-zinc-500 cursor-not-allowed'
                : 'bg-[#334537] dark:bg-[#4A5D4E] hover:bg-[#253228] dark:hover:bg-[#3d4d40] shadow-[0_4px_12px_rgba(51,69,55,0.15)]'
              }`}
            whileTap={!(noteLimitReached && !editingNote) ? { scale: 0.97 } : undefined}
          >
            {editingNote ? 'Update Note' : 'Save Note'}
          </motion.button>
        </div>
      </div>

      {noteLimitReached && !editingNote && (
        <div className="mt-3 text-xs text-red-500 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 p-2.5 rounded-xl text-center transition-colors">
          <strong>Seedling Plan limit reached (Max 4 notes in demo).</strong> Upgrade to the <strong>Orchard plan</strong> on the Pricing tab for unlimited thoughts!
        </div>
      )}
    </div>
  );
};
