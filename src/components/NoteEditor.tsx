import React, { useState, useEffect } from 'react';
import { Note, Category, NoteStatus, ListItem } from '../types';
import { Image, List, X, Plus, Check } from 'lucide-react';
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

const PRESET_IMAGES = [
  { name: 'Pine Orchard', url: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=600' },
  { name: 'Clay Pottery', url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600' },
  { name: 'Terracotta Herbs', url: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=600' }
];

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
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [showImageSelector, setShowImageSelector] = useState(false);
  const [listItems, setListItems] = useState<ListItem[]>([]);
  const [showListBuilder, setShowListBuilder] = useState(false);
  const [newListItemText, setNewListItemText] = useState('');

  // Sync state with editing note
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCatId(editingNote.categoryId);
      setStatus(editingNote.status);
      setImageUrl(editingNote.imageUrl);
      setListItems(editingNote.listItems || []);
      if (editingNote.listItems && editingNote.listItems.length > 0) {
        setShowListBuilder(true);
      } else {
        setShowListBuilder(false);
      }
    } else {
      setTitle('');
      setContent('');
      // Default to selected category if any, else first category
      setCatId(selectedCategoryId && selectedCategoryId !== 'cat-archives' ? selectedCategoryId : (categories[0]?.id || ''));
      setStatus('Draft');
      setImageUrl(undefined);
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
      imageUrl,
      listItems: listItems.length > 0 ? listItems : undefined
    });
    // Reset if creating new
    if (!editingNote) {
      setTitle('');
      setContent('');
      setImageUrl(undefined);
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
    <div className="bg-[#fcfaf9] border border-[#eae8e7] rounded-[24px] p-6 shadow-[0_8px_30px_rgb(210,125,86,0.04)] relative overflow-hidden mb-8 transition-all">
      {/* Absolute background accent mimicking the top-right highlight */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#BFE982]/15 rounded-full blur-2xl pointer-events-none" />

      {/* Note Editor Header Inputs */}
      <div className="space-y-4 relative z-10">
        <input
          type="text"
          placeholder="Note Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-3xl font-display font-bold italic text-gray-800 placeholder-gray-400 bg-transparent border-none focus:outline-none focus:ring-0"
        />

        <textarea
          placeholder="Start writing..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          className="w-full text-sm text-gray-700 placeholder-gray-400 bg-transparent border-none focus:outline-none focus:ring-0 resize-none font-sans"
        />
      </div>

      {/* Live attached Image Preview */}
      {imageUrl && (
        <div className="relative mt-3 mb-4 rounded-xl overflow-hidden max-h-48 border border-[#eae8e7] z-10">
          <img src={imageUrl} alt="Attached" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <button
            onClick={() => setImageUrl(undefined)}
            className="absolute top-2 right-2 bg-black/60 text-white hover:bg-black p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Live Checkbox List Builder */}
      {showListBuilder && (
        <div className="mt-2 mb-4 p-4 bg-[#f6f3f2] rounded-xl border border-[#eae8e7] relative z-10 space-y-2">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-[#4A5D4E] flex items-center gap-1">
              <List size={14} /> Checkable List Items
            </span>
            <button onClick={() => { setListItems([]); setShowListBuilder(false); }} className="text-gray-400 hover:text-gray-600">
              <X size={12} />
            </button>
          </div>

          {/* List items render */}
          <div className="space-y-1.5">
            {listItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-2 group bg-white/70 px-2.5 py-1.5 rounded-lg border border-gray-100">
                <button
                  type="button"
                  onClick={() => handleToggleListItem(item.id)}
                  className="flex items-center gap-2.5 text-xs text-left text-gray-700"
                >
                  <span className={`w-4 h-4 rounded-md border flex items-center justify-center transition-all ${item.checked ? 'bg-[#4A5D4E] border-[#4A5D4E] text-white' : 'border-gray-300 bg-white'}`}>
                    {item.checked && <Check size={10} strokeWidth={3} />}
                  </span>
                  <span className={item.checked ? 'line-through text-gray-400' : 'text-gray-700'}>{item.text}</span>
                </button>
                <button onClick={() => handleRemoveListItem(item.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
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
              className="flex-1 text-xs px-2.5 py-1.5 border border-[#eae8e7] rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]"
            />
            <button type="submit" className="px-2.5 py-1.5 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-all">
              <Plus size={12} /> Add
            </button>
          </form>
        </div>
      )}

      <hr className="border-[#f0eded] my-4" />

      {/* Editor Controls Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
        {/* Left Action Icons */}
        <div className="flex items-center gap-3">
          {/* Preset Image Attachment trigger */}
          <div className="relative">
            <button
              onClick={() => setShowImageSelector(!showImageSelector)}
              className={`p-2 rounded-lg hover:bg-[#f0eded] transition-all cursor-pointer ${imageUrl ? 'text-[#D27D56]' : 'text-gray-500'}`}
              title="Attach organic photo"
            >
              <Image size={20} />
            </button>

            {showImageSelector && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setShowImageSelector(false)} />
                <div className="absolute left-0 bottom-full mb-2 w-56 bg-white border border-[#eae8e7] rounded-xl shadow-xl p-2.5 z-30 animate-fadeIn space-y-1.5">
                  <p className="text-[10px] font-bold text-gray-400 px-1 mb-1">CHOOSE ORGANIC IMAGE</p>
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.name}
                      onClick={() => {
                        setImageUrl(img.url);
                        setShowImageSelector(false);
                      }}
                      className="w-full flex items-center gap-2 p-1 hover:bg-[#f6f3f2] rounded-lg transition-colors text-left"
                    >
                      <img src={img.url} className="w-8 h-8 rounded-md object-cover" referrerPolicy="no-referrer" />
                      <span className="text-xs text-gray-700">{img.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* List Creator trigger */}
          <button
            onClick={() => setShowListBuilder(!showListBuilder)}
            className={`p-2 rounded-lg hover:bg-[#f0eded] transition-all cursor-pointer ${showListBuilder ? 'text-[#4A5D4E] bg-[#4A5D4E]/10' : 'text-gray-500'}`}
            title="Create list items"
          >
            <List size={20} />
          </button>

          {/* Dynamic Category Selector */}
          <div className="flex items-center gap-1.5 border-l border-gray-200 pl-3.5">
            <span className="text-xs text-gray-400">Category:</span>
            <select
              value={catId}
              onChange={(e) => setCatId(e.target.value)}
              className="text-xs font-semibold bg-transparent border-none text-gray-700 focus:outline-none focus:ring-0 cursor-pointer hover:text-[#4A5D4E]"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status Selector */}
          <div className="flex items-center gap-1.5 border-l border-gray-200 pl-3.5">
            <span className="text-xs text-gray-400">Status:</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as NoteStatus)}
              className="text-xs font-semibold bg-transparent border-none text-gray-700 focus:outline-none focus:ring-0 cursor-pointer hover:text-[#4A5D4E]"
            >
              <option value="Draft">Draft</option>
              <option value="Completed">Completed</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2">
          {editingNote && onCancelEdit && (
            <button
              onClick={onCancelEdit}
              className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 cursor-pointer transition-colors"
            >
              Cancel
            </button>
          )}

          <motion.button
            onClick={handleSave}
            disabled={noteLimitReached && !editingNote}
            className={`px-6 py-2 text-sm font-semibold rounded-full text-white cursor-pointer transition-all ${
              noteLimitReached && !editingNote
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-[#334537] hover:bg-[#253228] shadow-[0_4px_12px_rgba(51,69,55,0.15)]'
            }`}
            whileTap={!(noteLimitReached && !editingNote) ? { scale: 0.97 } : undefined}
          >
            {editingNote ? 'Update Note' : 'Save Note'}
          </motion.button>
        </div>
      </div>

      {noteLimitReached && !editingNote && (
        <div className="mt-3 text-xs text-red-500 bg-red-50 border border-red-100 p-2.5 rounded-xl text-center">
          <strong>Seedling Plan limit reached (Max 4 notes in demo).</strong> Upgrade to the <strong>Orchard plan</strong> on the Pricing tab for unlimited thoughts!
        </div>
      )}
    </div>
  );
};
