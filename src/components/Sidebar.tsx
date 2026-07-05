import React, { useState } from 'react';
import { Category } from '../types';
import { LucideIcon } from './LucideIcon';
import { Plus, Check, Settings as SettingsIcon, HelpCircle, X, Lightbulb, Edit2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
  onAddCategory: (name: string, icon: string, color: string) => void;
  onEditCategory: (id: string, name: string, icon: string, color: string) => void;
  onDeleteCategory: (id: string) => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  onCreateNote: () => void;
}

const AVAILABLE_ICONS = ['BookOpen', 'Briefcase', 'Lightbulb', 'Bookmark', 'Compass', 'Heart', 'Coffee', 'Award'];

const AVAILABLE_COLORS = [
  { bg: 'bg-indigo-100 text-indigo-700', border: 'border-indigo-400', value: '#6366f1' },
  { bg: 'bg-[#0f766e]/10 text-[#0f766e]', border: 'border-[#0f766e]', value: '#0f766e' },
  { bg: 'bg-[#4A5D4E]/10 text-[#4A5D4E]', border: 'border-[#4A5D4E]', value: '#4A5D4E' },
  { bg: 'bg-[#BFE982]/20 text-[#4A5D4E]', border: 'border-[#BFE982]', value: '#BFE982' },
  { bg: 'bg-[#D27D56]/10 text-[#D27D56]', border: 'border-[#D27D56]', value: '#D27D56' },
  { bg: 'bg-[#FE9358]/10 text-[#FE9358]', border: 'border-[#FE9358]', value: '#FE9358' },
  { bg: 'bg-rose-100 text-rose-700', border: 'border-rose-400', value: '#f43f5e' }
];

export const Sidebar: React.FC<SidebarProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
  onOpenSettings,
  onOpenHelp,
  onCreateNote,
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('Bookmark');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const handleEditClick = (cat: Category) => {
    setEditingCategoryId(cat.id);
    setNewCatName(cat.name);
    setSelectedIcon(cat.icon);

    const colorIndex = AVAILABLE_COLORS.findIndex((c) => c.bg === cat.color);
    setSelectedColorIndex(colorIndex >= 0 ? colorIndex : 0);

    setIsCreating(true);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setNewCatName('');
    setEditingCategoryId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const colorConfig = AVAILABLE_COLORS[selectedColorIndex];

    if (editingCategoryId) {
      onEditCategory(
        editingCategoryId,
        newCatName.trim(),
        selectedIcon,
        colorConfig.bg
      );
    } else {
      onAddCategory(
        newCatName.trim(),
        selectedIcon,
        colorConfig.bg
      );
    }

    // Reset form
    setNewCatName('');
    setIsCreating(false);
    setEditingCategoryId(null);
  };

  // Helper function to extract active background and text styling classes dynamically
  const getActiveCategoryStyles = (colorStr: string) => {
    const [bgClass, textClass] = colorStr.split(' ');

    // Check if arbitrary hex color exists (e.g. bg-[#D27D56]/10)
    if (bgClass.includes('[#')) {
      const hexColor = bgClass.match(/#([A-Fa-f0-9]{6})/)?.[0];
      if (hexColor) {
        const isLightColor = hexColor.toUpperCase() === '#BFE982';
        return {
          bg: `bg-[${hexColor}]`,
          text: isLightColor ? 'text-[#4A5D4E] font-bold shadow-sm' : 'text-white font-bold shadow-sm',
          iconBg: isLightColor ? 'bg-[#4A5D4E]/10' : 'bg-white/20',
          iconText: isLightColor ? 'text-[#4A5D4E]' : 'text-white'
        };
      }
    }

    // Tailwind standard classes
    if (bgClass.includes('indigo-')) {
      return {
        bg: 'bg-indigo-600',
        text: 'text-white font-bold shadow-sm',
        iconBg: 'bg-white/20',
        iconText: 'text-white'
      };
    }
    if (bgClass.includes('rose-')) {
      return {
        bg: 'bg-rose-600',
        text: 'text-white font-bold shadow-sm',
        iconBg: 'bg-white/20',
        iconText: 'text-white'
      };
    }

    // Default fallback
    return {
      bg: 'bg-[#4A5D4E]',
      text: 'text-white font-bold shadow-sm',
      iconBg: 'bg-white/20',
      iconText: 'text-white'
    };
  };

  return (
    <div className="w-64 border-r border-[#eae8e7] dark:border-zinc-800 bg-[#fbf9f8] dark:bg-[#121312] p-5 flex flex-col h-full shrink-0 select-none transition-colors duration-300">
      {/* Brand Header */}
      <div
        className="mb-8 flex items-center gap-3 cursor-pointer select-none"
        onClick={() => onSelectCategory(null)}
      >
        <span className="text-3xl font-display font-bold text-[#4A5D4E] dark:text-[#BFE982] tracking-tight transition-colors">Note?</span>
      </div>

      {/* Primary Action: Create Note */}
      <button
        onClick={onCreateNote}
        className="w-full py-3 px-4 mb-6 bg-[#D27D56] hover:bg-[#b7613a] active:scale-[0.97] text-white text-sm font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer shadow-md shadow-[#D27D56]/15 hover:shadow-lg hover:shadow-[#D27D56]/25"
      >
        <Plus size={15} />
        <span>Create Note</span>
      </button>

      {/* Categories Heading */}
      <div className="mb-4">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-zinc-500 font-sans">Categories</h3>
      </div>

      {/* Create Category Button/Form container */}
      <div className="mb-4">
        <AnimatePresence mode="wait">
          {!isCreating ? (
            <motion.button
              key="btn"
              onClick={() => setIsCreating(true)}
              className="w-full py-2.5 px-3 border border-dashed border-[#4A5D4E]/30 dark:border-zinc-700/50 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold text-[#4A5D4E] dark:text-[#BFE982] hover:border-[#4A5D4E] dark:hover:border-[#BFE982] hover:bg-[#4A5D4E]/5 dark:hover:bg-[#BFE982]/5 transition-all duration-200 cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Plus size={13} />
              <span>New Category</span>
            </motion.button>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              onSubmit={handleSubmit}
              className="p-3 bg-white dark:bg-[#181a18] rounded-xl border border-[#eae8e7] dark:border-zinc-800 space-y-3 shadow-sm animate-fadeIn"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
                  {editingCategoryId ? 'Edit Category' : 'New Category'}
                </span>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X size={12} />
                </button>
              </div>

              <input
                type="text"
                placeholder="Category name..."
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 border border-[#eae8e7] dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-200 focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
                autoFocus
                required
              />

              {/* Icon selector */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Select Icon</span>
                <div className="grid grid-cols-4 gap-1">
                  {AVAILABLE_ICONS.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setSelectedIcon(icon)}
                      className={`p-1.5 rounded-lg flex justify-center items-center transition-all border cursor-pointer ${selectedIcon === icon
                        ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                        : 'bg-white dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 border-[#eae8e7] dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'
                        }`}
                    >
                      <LucideIcon name={icon} size={12} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Color selector */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">Select Color</span>
                <div className="flex gap-1.5 flex-wrap pt-0.5">
                  {AVAILABLE_COLORS.map((color, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedColorIndex(index)}
                      className={`w-5 h-5 rounded-full flex justify-center items-center transition-all border cursor-pointer ${selectedColorIndex === index
                        ? 'ring-2 ring-offset-1 ring-[#4A5D4E] dark:ring-[#BFE982] dark:ring-offset-zinc-900 border-[#4A5D4E] dark:border-[#BFE982]'
                        : 'border-[#eae8e7] dark:border-zinc-800 hover:scale-105'
                        }`}
                      style={{ backgroundColor: color.value }}
                    >
                      {selectedColorIndex === index && (
                        <Check size={10} className="text-white drop-shadow-sm" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-1.5 bg-[#4A5D4E] hover:bg-[#3d4d40] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer active:scale-[0.98]"
              >
                {editingCategoryId ? 'Save Category' : 'Add Category'}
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
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${selectedCategoryId === null
            ? 'bg-[#4A5D4E] text-white shadow-sm font-semibold'
            : 'text-gray-600 dark:text-zinc-400 hover:bg-[#eae8e7]/50 dark:hover:bg-zinc-800/50 hover:text-[#1b1c1c] dark:hover:text-white'
            }`}
        >
          <div className="flex items-center gap-2.5">
            <div className={`p-1.5 rounded-lg transition-all ${selectedCategoryId === null
                ? 'bg-white/20 text-white'
                : 'bg-[#4A5D4E]/10 text-[#4A5D4E]'
              }`}>
              <LucideIcon name="Compass" size={14} />
            </div>
            <span>All Thoughts</span>
          </div>
        </button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const isActive = selectedCategoryId === cat.id;
          const isSystemCategory = cat.id === 'cat-archives';
          const activeStyle = getActiveCategoryStyles(cat.color);
          const [bgClass, textClass] = (cat.color || 'bg-gray-100 text-gray-600').split(' ');

          return (
            <div
              key={cat.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectCategory(cat.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectCategory(cat.id);
                }
              }}
              className={`group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D4E]/50 ${isActive
                ? `${activeStyle.bg} ${activeStyle.text}`
                : 'text-gray-600 dark:text-zinc-400 hover:bg-[#eae8e7]/50 dark:hover:bg-zinc-800/50 hover:text-[#1b1c1c] dark:hover:text-white'
                }`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`p-1.5 rounded-lg transition-all ${isActive
                    ? `${activeStyle.iconBg} ${activeStyle.iconText}`
                    : `${bgClass} ${textClass}`
                  }`}>
                  <LucideIcon name={cat.icon} size={14} />
                </div>
                <span>{cat.name}</span>
              </div>

              {/* Edit/Delete Actions (Only visible on hover/active and NOT for system categories like Archives) */}
              {!isSystemCategory && (
                <div className={`opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-all duration-150 flex items-center gap-1 shrink-0 ${isActive ? 'text-white/80' : 'text-gray-400 dark:text-zinc-500'
                  }`}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditClick(cat);
                    }}
                    className={`p-1 rounded-md transition-colors cursor-pointer ${isActive ? 'hover:bg-white/20 hover:text-white' : 'hover:bg-gray-200 dark:hover:bg-zinc-800 hover:text-gray-700 dark:hover:text-zinc-200'
                      }`}
                    title="Edit category"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCategory(cat.id);
                    }}
                    className={`p-1 rounded-md transition-colors cursor-pointer ${isActive ? 'hover:bg-white/20 hover:text-red-200' : 'hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-500'
                      }`}
                    title="Delete category"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Settings & Help */}
      <div className="pt-4 border-t border-[#eae8e7] dark:border-zinc-800 space-y-1 shrink-0">
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 dark:text-zinc-400 hover:bg-[#eae8e7]/50 dark:hover:bg-zinc-800/50 hover:text-gray-800 dark:hover:text-zinc-200 transition-all cursor-pointer"
        >
          <SettingsIcon size={16} />
          <span>Plans & Billing</span>
        </button>
        <button
          onClick={onOpenHelp}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 dark:text-zinc-400 hover:bg-[#eae8e7]/50 dark:hover:bg-zinc-800/50 hover:text-gray-800 dark:hover:text-zinc-200 transition-all cursor-pointer"
        >
          <HelpCircle size={16} />
          <span>Support & Help</span>
        </button>
      </div>
    </div>
  );
};
