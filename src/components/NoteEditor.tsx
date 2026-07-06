import React, { useState, useEffect, useRef } from 'react';
import { Note, Category, NoteStatus, ListItem } from '../types';
import { List, X, Plus, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface NoteEditorProps {
  categories: Category[];
  selectedCategoryId: string | null;
  editingNote: Note | null;
  onSaveNote: (noteData: {
    title: string;
    content: string;
    categoryId: string;
    status: NoteStatus;
    imageUrl?: string;
    listItems?: ListItem[];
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
  const [content, setContent] = useState('');
  const [catId, setCatId] = useState('');
  const [status, setStatus] = useState<NoteStatus>('Draft');
  const [listItems, setListItems] = useState<ListItem[]>([]);
  const [showListBuilder, setShowListBuilder] = useState(false);
  const [newListItemText, setNewListItemText] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea to fit text length + extra spacing
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.max(150, textarea.scrollHeight) + 40}px`;
    }
  }, [content]);

  // Sync state with editing note
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCatId(editingNote.categoryId);
      setStatus(editingNote.status);
      setListItems(editingNote.listItems || []);
      if (editingNote.listItems && editingNote.listItems.length > 0) {
        setShowListBuilder(true);
      } else {
        setShowListBuilder(false);
      }
    } else {
      setTitle('');
      setContent('');
      setCatId(selectedCategoryId && selectedCategoryId !== 'cat-archives' ? selectedCategoryId : (categories[0]?.id || ''));
      setStatus('Draft');
      setListItems([]);
      setShowListBuilder(false);
    }
  }, [editingNote, selectedCategoryId, categories]);

  const handleSave = () => {
    if (!title.trim() && !content.trim() && listItems.length === 0) return;
    onSaveNote({
      title: title.trim() || 'Untitled Thought',
      content: content.trim(),
      categoryId: catId,
      status,
      imageUrl: editingNote?.imageUrl,
      listItems: listItems.length > 0 ? listItems : undefined
    });
    if (!editingNote) {
      setTitle('');
      setContent('');
      setListItems([]);
      setShowListBuilder(false);
    }
  };

  const handleAddListItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListItemText.trim()) return;
    const newItem: ListItem = {
      id: `li-${Date.now()}-${Math.random()}`,
      text: newListItemText.trim(),
      checked: false
    };
    setListItems([...listItems, newItem]);
    setNewListItemText('');
  };

  const handleToggleListItem = (id: string) => {
    setListItems(listItems.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const handleRemoveListItem = (id: string) => {
    setListItems(listItems.filter(item => item.id !== id));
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
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full text-sm text-gray-700 dark:text-zinc-300 placeholder-gray-400 dark:placeholder-zinc-650 bg-transparent border-none focus:outline-none focus:ring-0 resize-none font-sans overflow-hidden"
          />
        </div>

        {/* Live Checkbox List Builder */}
        {showListBuilder && (
          <div className="mt-2 mb-4 p-4 bg-[#f6f3f2] dark:bg-zinc-950/40 rounded-xl border border-[#eae8e7] dark:border-zinc-850 relative z-10 space-y-2">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-[#4A5D4E] dark:text-[#BFE982] flex items-center gap-1">
                <List size={14} /> Checkable List Items
              </span>
              <button onClick={() => { setListItems([]); setShowListBuilder(false); }} className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer">
                <X size={12} />
              </button>
            </div>

            {/* List items render */}
            <div className="space-y-1.5">
              {listItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 group bg-white/70 dark:bg-zinc-900/50 px-2.5 py-1.5 rounded-lg border border-gray-100 dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => handleToggleListItem(item.id)}
                    className="flex items-center gap-2.5 text-xs text-left text-gray-700 dark:text-zinc-300 cursor-pointer"
                  >
                    <span className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${item.checked ? 'bg-[#4A5D4E] border-[#4A5D4E] dark:bg-[#BFE982] dark:border-[#BFE982] text-white dark:text-zinc-950' : 'border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800'}`}>
                      {item.checked && <Check size={10} strokeWidth={3} />}
                    </span>
                    <span className={item.checked ? 'line-through text-gray-400 dark:text-zinc-500' : 'text-gray-700 dark:text-zinc-300'}>{item.text}</span>
                  </button>
                  <button onClick={() => handleRemoveListItem(item.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            {/* Add item form */}
            <form onSubmit={handleAddListItem} className="flex gap-2 pt-1.5">
              <input
                type="text"
                placeholder="Add checklist item..."
                value={newListItemText}
                onChange={(e) => setNewListItemText(e.target.value)}
                className="flex-1 text-xs px-2.5 py-1.5 border border-[#eae8e7] dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 text-gray-750 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982]"
              />
              <button type="submit" className="px-2.5 py-1.5 bg-[#4A5D4E] dark:bg-[#4A5D4E] hover:bg-[#3d4d40] text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-all cursor-pointer">
                <Plus size={12} /> Add
              </button>
            </form>
          </div>
        )}
      </div>

      <hr className="border-[#f0eded] dark:border-zinc-800 mb-4 relative z-10" />

      {/* Editor Controls Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
        {/* Left Action Icons */}
        <div className="flex items-center gap-3">
          {/* List Creator trigger */}
          <button
            onClick={() => setShowListBuilder(!showListBuilder)}
            className={`p-2 rounded-lg hover:bg-[#f0eded] dark:hover:bg-zinc-800 transition-all cursor-pointer ${showListBuilder ? 'text-[#4A5D4E] dark:text-[#BFE982] bg-[#4A5D4E]/10 dark:bg-[#BFE982]/10' : 'text-gray-500 dark:text-zinc-400'}`}
            title="Create list items"
          >
            <List size={20} />
          </button>

          {/* Dynamic Category Selector */}
          <div className="flex items-center gap-1.5 border-l border-gray-200 dark:border-zinc-800 pl-3.5">
            <span className="text-xs text-gray-400 dark:text-zinc-500">Category:</span>
            <select
              value={catId}
              onChange={(e) => setCatId(e.target.value)}
              className="text-xs font-semibold bg-transparent dark:bg-zinc-900 border-none text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-0 cursor-pointer hover:text-[#4A5D4E] dark:hover:text-[#BFE982]"
            >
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
              <option value="Draft" className="dark:bg-zinc-900">Draft</option>
              <option value="Completed" className="dark:bg-zinc-900">Completed</option>
              <option value="Archived" className="dark:bg-zinc-900">Archived</option>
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
