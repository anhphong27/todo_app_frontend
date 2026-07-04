import React, { useState } from 'react';
import { Category } from '../types';
import { LucideIcon } from './LucideIcon';
import { Plus, Check, Settings as SettingsIcon, HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
  onAddCategory: (name: string, icon: string, color: string) => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
}

const AVAILABLE_ICONS = ['BookOpen', 'Briefcase', 'Lightbulb', 'Bookmark', 'Compass', 'Heart', 'Coffee', 'Award'];
const AVAILABLE_COLORS = [
  { bg: 'bg-[#4A5D4E]/10 text-[#4A5D4E]', border: 'border-[#4A5D4E]', value: '#4A5D4E' },
  { bg: 'bg-[#D27D56]/10 text-[#D27D56]', border: 'border-[#D27D56]', value: '#D27D56' },
  { bg: 'bg-[#BFE982]/20 text-[#4A5D4E]', border: 'border-[#BFE982]', value: '#BFE982' },
  { bg: 'bg-[#FE9358]/10 text-[#FE9358]', border: 'border-[#FE9358]', value: '#FE9358' },
  { bg: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-400', value: 'indigo' },
  { bg: 'bg-rose-100 text-rose-700', border: 'border-rose-400', value: 'rose' }
];

export const Sidebar: React.FC<SidebarProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddCategory,
  onOpenSettings,
  onOpenHelp,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Bookmark');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const colorConfig = AVAILABLE_COLORS[selectedColorIndex];
    // Create custom category representation
    onAddCategory(
      newCatName.trim(),
      selectedIcon,
      colorConfig.bg
    );

    // Reset form
    setNewCatName('');
    setIsCreating(false);
  };

  return (
    <div className="w-64 border-r border-[#eae8e7] bg-[#fbf9f8] p-6 flex flex-col h-full shrink-0">
      {/* Brand Header */}
      <div className="mb-8 flex items-center gap-2 cursor-pointer" onClick={() => onSelectCategory(null)}>
        <span className="text-2xl font-display font-bold text-[#4A5D4E] tracking-tight">NotesApp</span>
      </div>

      {/* Categories Heading */}
      <div className="mb-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 font-sans">Categories</h3>
        <p className="text-xs text-gray-400">Organize your thoughts</p>
      </div>

      {/* Create Category Button */}
      <div className="mb-6">
        <AnimatePresence mode="wait">
          {!isCreating ? (
            <motion.button
              key="btn"
              onClick={() => setIsCreating(true)}
              className="w-full py-3 px-4 border-2 border-dashed border-[#4A5D4E]/30 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-[#4A5D4E] hover:border-[#4A5D4E] hover:bg-[#4A5D4E]/5 transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Plus size={16} />
              <span>Create Category</span>
            </motion.button>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="p-3 bg-[#f6f3f2] rounded-xl border border-[#eae8e7] space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-gray-600">New Category</span>
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={14} />
                </button>
              </div>

              <input
                type="text"
                placeholder="Category Name"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="w-full text-xs p-2 border border-[#eae8e7] rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-[#4A5D4E]"
                autoFocus
                required
              />

              {/* Icon selector */}
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400">Select Icon</span>
                <div className="grid grid-cols-4 gap-1">
                  {AVAILABLE_ICONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setSelectedIcon(icon)}
                      className={`p-1.5 rounded-md flex justify-center items-center transition-all ${
                        selectedIcon === icon
                          ? 'bg-[#4A5D4E] text-white'
                          : 'bg-white text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      <LucideIcon name={icon} size={14} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Color selector */}
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400">Select Color</span>
                <div className="flex gap-1.5 flex-wrap">
                  {AVAILABLE_COLORS.map((color, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedColorIndex(index)}
                      className={`w-5 h-5 rounded-full flex justify-center items-center transition-all border ${
                        selectedColorIndex === index
                          ? 'ring-2 ring-offset-1 ring-[#4A5D4E]'
                          : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color.value.startsWith('#') ? color.value : '#a78bfa' }}
                    >
                      {selectedColorIndex === index && (
                        <Check size={10} className="text-white drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-1.5 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Add Category
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Categories List */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {/* All Thoughts (Selected Category = null) */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
            selectedCategoryId === null
              ? 'bg-[#4A5D4E] text-white shadow-sm font-semibold'
              : 'text-gray-600 hover:bg-[#f0eded] hover:text-[#1b1c1c]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <LucideIcon name="Compass" size={18} />
            <span>All Thoughts</span>
          </div>
        </button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const isActive = selectedCategoryId === cat.id;
          // Extract background & text style if not active
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#4A5D4E] text-white shadow-sm font-semibold'
                  : 'text-gray-600 hover:bg-[#f0eded] hover:text-[#1b1c1c]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <LucideIcon name={cat.icon} size={18} />
                <span>{cat.name}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Settings & Help */}
      <div className="pt-4 border-t border-[#eae8e7] space-y-1 shrink-0">
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-[#f0eded] hover:text-[#1b1c1c] transition-all cursor-pointer"
        >
          <SettingsIcon size={18} />
          <span>Settings</span>
        </button>
        <button
          onClick={onOpenHelp}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-[#f0eded] hover:text-[#1b1c1c] transition-all cursor-pointer"
        >
          <HelpCircle size={18} />
          <span>Help</span>
        </button>
      </div>
    </div>
  );
};
