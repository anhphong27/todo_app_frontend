import { useState, useEffect } from 'react';
import { Note, Category, SubscriptionPlan, User, ActiveTab, SortOption, NoteStatus } from './types';
import { INITIAL_CATEGORIES, INITIAL_NOTES } from './data';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NoteEditor } from './components/NoteEditor';
import { NoteCard } from './components/NoteCard';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthView } from './components/AuthView';
import { PricingView } from './components/PricingView';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Info, Sparkles, CheckCircle, Heart, Trash, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const STORAGE_KEY_NOTES = 'notesapp_notes_v1';
const STORAGE_KEY_CATEGORIES = 'notesapp_categories_v1';
const STORAGE_KEY_USER = 'notesapp_user_v1';

export default function App() {
  // --- States ---
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | NoteStatus>('All');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');
  const [activeTab, setActiveTab] = useState<ActiveTab>('Home');
  const [user, setUser] = useState<User>({
    email: 'hello@example.com',
    isLoggedIn: true,
    plan: 'Seedling',
    purchasedBoosters: [],
    notesCount: 0
  });

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'category' | 'note'; id: string } | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // --- Initialize data from LocalStorage ---
  useEffect(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY_NOTES);
    const savedCategories = localStorage.getItem(STORAGE_KEY_CATEGORIES);
    const savedUser = localStorage.getItem(STORAGE_KEY_USER);

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      setNotes(INITIAL_NOTES);
      localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(INITIAL_NOTES));
    }

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    } else {
      setCategories(INITIAL_CATEGORIES);
      localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
    }

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // By default, start with a simulated logged in account to let users preview the workspace instantly
      const defaultUser: User = {
        email: 'hello@example.com',
        isLoggedIn: true,
        plan: 'Seedling',
        purchasedBoosters: [],
        notesCount: INITIAL_NOTES.length
      };
      setUser(defaultUser);
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(defaultUser));
    }
  }, []);

  // --- Show quick toast notification ---
  const triggerToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // --- Calculations: Note Limits ---
  const getNoteCapacity = () => {
    if (user.plan === 'Orchard') return Infinity;
    let limit = 4; // Default capacity in Seedling for this demo to easily showcase upgrade triggers
    if (user.purchasedBoosters.includes('plus_50')) limit += 50;
    if (user.purchasedBoosters.includes('plus_100')) limit += 100;
    return limit;
  };

  const noteCapacity = getNoteCapacity();
  const activeNotesCount = notes.length;
  const isCapacityReached = activeNotesCount >= noteCapacity;

  // --- Save / Update Note ---
  const handleSaveNote = (noteData: {
    title: string;
    content: string;
    categoryId: string;
    status: NoteStatus;
    imageUrl?: string;
    listItems?: any[];
  }) => {
    let updatedNotes: Note[] = [];

    if (editingNote) {
      // Update existing note
      updatedNotes = notes.map((n) =>
        n.id === editingNote.id
          ? {
              ...n,
              ...noteData,
              updatedAt: new Date().toISOString(),
            }
          : n
      );
      setEditingNote(null);
      triggerToast('Thought updated successfully!', 'success');
    } else {
      // Check limit before saving new
      if (isCapacityReached) {
        triggerToast('Capacity limit reached! Expand your workspace on the Pricing tab.', 'error');
        return;
      }

      // Create new note
      const newNote: Note = {
        id: `note-${Date.now()}`,
        title: noteData.title,
        content: noteData.content,
        categoryId: noteData.categoryId,
        createdAt: new Date().toISOString(),
        status: noteData.status,
        favorite: false,
        imageUrl: noteData.imageUrl,
        listItems: noteData.listItems,
      };

      updatedNotes = [newNote, ...notes];
      triggerToast('New thought added to your garden!', 'success');
    }

    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes));

    // Update user stats
    const updatedUser = { ...user, notesCount: updatedNotes.length };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
  };

  // --- Delete Note ---
  const handleDeleteNote = (id: string) => {
    setDeleteTarget({ type: 'note', id });
  };

  const executeDeleteNote = (id: string) => {
    const updatedNotes = notes.filter((n) => n.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes));
    triggerToast('Thought removed from garden.', 'info');

    const updatedUser = { ...user, notesCount: updatedNotes.length };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
  };

  // --- Toggle Archive Note ---
  const handleToggleArchiveNote = (id: string) => {
    const updatedNotes = notes.map((n) => {
      if (n.id === id) {
        const isArchived = n.status === 'Archived';
        return {
          ...n,
          status: (isArchived ? 'Draft' : 'Archived') as NoteStatus,
        };
      }
      return n;
    });
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes));
    triggerToast('Note status updated.', 'success');
  };

  // --- Toggle Favorite / Star Note ---
  const handleToggleFavoriteNote = (id: string) => {
    const updatedNotes = notes.map((n) =>
      n.id === id ? { ...n, favorite: !n.favorite } : n
    );
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes));
  };

  // --- Add Category ---
  const handleAddCategory = (name: string, icon: string, color: string) => {
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name,
      icon,
      color,
    };
    const updatedCategories = [...categories, newCategory];
    setCategories(updatedCategories);
    localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(updatedCategories));
    triggerToast(`Category "${name}" created!`, 'success');
  };

  // --- Edit Category ---
  const handleEditCategory = (id: string, name: string, icon: string, color: string) => {
    const updatedCategories = categories.map((c) =>
      c.id === id ? { ...c, name, icon, color } : c
    );
    setCategories(updatedCategories);
    localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(updatedCategories));
    triggerToast(`Category "${name}" updated!`, 'success');
  };

  // --- Delete Category ---
  const handleDeleteCategory = (id: string) => {
    setDeleteTarget({ type: 'category', id });
  };

  const executeDeleteCategory = (id: string) => {
    const updatedCategories = categories.filter((c) => c.id !== id);
    setCategories(updatedCategories);
    localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(updatedCategories));

    // Update notes: move notes that belonged to this category to 'cat-journal' (default)
    const updatedNotes = notes.map((n) =>
      n.categoryId === id ? { ...n, categoryId: 'cat-journal' } : n
    );
    setNotes(updatedNotes);
    localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(updatedNotes));

    if (selectedCategoryId === id) {
      setSelectedCategoryId(null);
    }

    triggerToast('Category deleted successfully!', 'info');
  };

  // --- Update Plan ---
  const handleUpdatePlan = (plan: SubscriptionPlan) => {
    const updatedUser = { ...user, plan };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    triggerToast(plan === 'Orchard' ? 'Subscribed to Orchard! Notes limit is now infinite.' : 'Plan updated.', 'success');
  };

  // --- Purchase Booster ---
  const handlePurchaseBooster = (boosterId: string) => {
    if (user.purchasedBoosters.includes(boosterId)) return;
    const updatedUser = {
      ...user,
      purchasedBoosters: [...user.purchasedBoosters, boosterId],
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    triggerToast('Booster activated! Your storage limit has expanded.', 'success');
  };

  // --- Auth Handlers ---
  const handleLoginSuccess = (email: string) => {
    const updatedUser = {
      ...user,
      email,
      isLoggedIn: true,
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    setActiveTab('Home');
    triggerToast('Access granted. Welcome back!', 'success');
  };

  const handleLogout = () => {
    const updatedUser = {
      email: '',
      isLoggedIn: false,
      plan: 'Seedling' as SubscriptionPlan,
      purchasedBoosters: [],
      notesCount: notes.length,
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    setActiveTab('Auth');
    triggerToast('Logged out of workspace safely.', 'info');
  };

  // --- Filter and Sort Logic ---
  const getFilteredAndSortedNotes = () => {
    // 1. Filter by Selected Category
    let filtered = notes;
    if (selectedCategoryId === 'cat-archives') {
      // Special section: show ONLY archived notes
      filtered = notes.filter((n) => n.status === 'Archived');
    } else if (selectedCategoryId) {
      // Normal category: show notes of that category
      if (statusFilter === 'Archived') {
        filtered = notes.filter((n) => n.categoryId === selectedCategoryId && n.status === 'Archived');
      } else {
        filtered = notes.filter((n) => n.categoryId === selectedCategoryId && n.status !== 'Archived');
      }
    } else {
      // Home default: show all notes
      if (statusFilter === 'Archived') {
        filtered = notes.filter((n) => n.status === 'Archived');
      } else {
        filtered = notes.filter((n) => n.status !== 'Archived');
      }
    }

    // 1.5 Filter by Status Filter State
    if (statusFilter !== 'All') {
      filtered = filtered.filter((n) => n.status === statusFilter);
    }

    // 2. Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      );
    }

    // 3. Sort by SortOption
    return [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'date-asc') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'title-desc') {
        return b.title.localeCompare(a.title);
      }
      return 0;
    });
  };

  const visibleNotes = getFilteredAndSortedNotes();

  return (
    <div className="flex h-screen bg-[#fbf9f8] dark:bg-[#121312] text-[#333333] dark:text-zinc-200 font-sans antialiased overflow-hidden select-none transition-colors duration-300">
      {/* Sidebar Wrapper for collapse animation */}
      <div className={`transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-0 opacity-0 -translate-x-full overflow-hidden' : 'w-64 opacity-100 translate-x-0'}`}>
        <Sidebar
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(id) => {
            setSelectedCategoryId(id);
            setEditingNote(null);
            // Auto route back to workspace if user clicks a category while on another tab
            setActiveTab('Home');
          }}
          onAddCategory={handleAddCategory}
          onEditCategory={handleEditCategory}
          onDeleteCategory={handleDeleteCategory}
          onOpenSettings={() => {
            setActiveTab('Pricing');
            triggerToast('Settings -> Upgrade Options.', 'info');
          }}
          onOpenHelp={() => {
            triggerToast('Help: Click headers to navigate or save a note with images!', 'info');
          }}
          onCreateNote={() => {
            setIsCreatingNote(true);
            setActiveTab('Home');
          }}
        />
      </div>

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header Bar */}
        <Header
          activeTab={activeTab}
          onChangeTab={(tab) => {
            setActiveTab(tab);
            setEditingNote(null);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          isLoggedIn={user.isLoggedIn}
          userEmail={user.email}
          onLogout={handleLogout}
          onCreateNoteClick={() => {
            setIsCreatingNote(true);
            setActiveTab('Home');
          }}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Dashboard Banner Alerts */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed top-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border text-xs font-bold font-sans ${
                toastMessage.type === 'success'
                  ? 'bg-[#4A5D4E]/10 border-[#4A5D4E]/20 text-[#4A5D4E] dark:bg-[#4A5D4E]/20 dark:border-[#4A5D4E]/30 dark:text-[#BFE982]'
                  : toastMessage.type === 'error'
                  ? 'bg-red-50 border-red-100 text-red-600 dark:bg-red-950/20 dark:border-red-900/30 dark:text-red-400'
                  : 'bg-orange-50 border-orange-100 text-[#D27D56] dark:bg-[#D27D56]/20 dark:border-[#D27D56]/30 dark:text-[#FE9358]'
              }`}
            >
              <span>{toastMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Canvas Routing */}
        <div className="flex-1 overflow-y-auto px-8 py-6 bg-[#fbf9f8] dark:bg-[#121312] transition-colors duration-300">
          <div className="max-w-[1200px] mx-auto">
            {activeTab === 'Home' && (
              <div className="space-y-6">
                {/* Simulated Limit Bar */}
                {user.plan === 'Seedling' && (
                  <div className="bg-[#f0eded] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600 dark:text-zinc-400 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <span className="text-[#4A5D4E] dark:text-[#BFE982] font-bold">Plan: Seedling</span>
                      <span>•</span>
                      <span>Usage: <strong>{activeNotesCount}</strong> of <strong>{noteCapacity}</strong> notes</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('Pricing')}
                      className="px-3 py-1 bg-[#D27D56] hover:bg-[#b7613a] text-white text-[10px] font-bold rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Unlock Unlimited Notes
                    </button>
                  </div>
                )}

                {/* Grid Title / Count header */}
                <div className="flex justify-between items-baseline mb-4 mt-8 pt-2">
                  <h3 className="text-2xl font-display font-bold italic text-[#1b1c1c] dark:text-zinc-100 tracking-tight transition-colors">
                    {selectedCategoryId === 'cat-archives'
                      ? 'Archived Thoughts'
                      : selectedCategoryId
                      ? `${categories.find((c) => c.id === selectedCategoryId)?.name || 'Category'} Thoughts`
                      : 'Recent Thoughts'}
                  </h3>
                  <div className="flex items-center gap-3">
                    {(searchQuery.trim() || statusFilter !== 'All') && (
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setStatusFilter('All');
                        }}
                        className="text-xs text-[#D27D56] hover:text-[#b7613a] font-semibold cursor-pointer underline transition-colors"
                      >
                        Clear Filters
                      </button>
                    )}
                    <span className="text-xs text-gray-400 dark:text-zinc-500 font-sans font-semibold transition-colors">
                      Showing {visibleNotes.length} notes
                    </span>
                  </div>
                </div>

                {/* Notes Grid */}
                {visibleNotes.length === 0 ? (
                  <div className="py-16 text-center border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-[24px] space-y-4 transition-colors duration-300">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-gray-500 dark:text-zinc-400 font-display italic transition-colors">No thoughts found in this garden.</p>
                      <p className="text-xs text-gray-400 dark:text-zinc-500 transition-colors">Try creating a category, typing a new note, or clearing filters.</p>
                    </div>
                    <div className="flex justify-center gap-3 pt-1">
                      {(searchQuery.trim() || statusFilter !== 'All') && (
                        <button
                          onClick={() => {
                            setSearchQuery('');
                            setStatusFilter('All');
                          }}
                          className="px-4 py-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-300 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          Clear Filters
                        </button>
                      )}
                      <button
                        onClick={() => setIsCreatingNote(true)}
                        className="px-4 py-2 bg-[#D27D56] hover:bg-[#b7613a] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-sm shadow-[#D27D56]/10"
                      >
                        <Plus size={12} />
                        <span>Create Note</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                      {visibleNotes.map((note) => {
                        const noteCat = categories.find((c) => c.id === note.categoryId) || categories[0];
                        return (
                          <NoteCard
                              key={note.id}
                              note={note}
                              category={noteCat}
                              onEdit={setEditingNote}
                              onDelete={handleDeleteNote}
                              onToggleArchive={handleToggleArchiveNote}
                              onToggleFavorite={handleToggleFavoriteNote}
                          />
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            )}

            {/* Analytics Creative Pulse Dashboard Tab */}
            {activeTab === 'Analytics' && (
              <AnalyticsView notes={notes} categories={categories} />
            )}

            {/* Auth Sign In / Account Information Tab */}
            {activeTab === 'Auth' && (
              <AuthView
                onLoginSuccess={handleLoginSuccess}
                isLoggedIn={user.isLoggedIn}
                currentUserEmail={user.email}
                onLogout={handleLogout}
              />
            )}

            {/* Pricing Tiers & boosters Tab */}
            {activeTab === 'Pricing' && (
              <PricingView
                user={user}
                onUpdatePlan={handleUpdatePlan}
                onPurchaseBooster={handlePurchaseBooster}
              />
            )}
          </div>
        </div>
      </div>

      {/* Note Editor Modal Pop-up */}
      <AnimatePresence>
        {(isCreatingNote || editingNote) && (
          <div 
            className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
            onClick={() => {
              setEditingNote(null);
              setIsCreatingNote(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-3xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <NoteEditor
                categories={categories}
                selectedCategoryId={selectedCategoryId}
                editingNote={editingNote}
                onSaveNote={(noteData) => {
                  handleSaveNote(noteData);
                  setIsCreatingNote(false);
                }}
                onCancelEdit={() => {
                  setEditingNote(null);
                  setIsCreatingNote(false);
                }}
                noteLimitReached={isCapacityReached}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Confirm Deletion Dialog Modal */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title={deleteTarget?.type === 'category' ? 'Delete Category' : 'Delete Thought'}
        targetName={
          deleteTarget
            ? deleteTarget.type === 'category'
              ? (categories.find((c) => c.id === deleteTarget.id)?.name || 'Category') + ' Category'
              : notes.find((n) => n.id === deleteTarget.id)?.title || 'Note'
            : undefined
        }
        message={
          deleteTarget?.type === 'category'
            ? 'Deleting this category will move all the thoughts inside to your default Journal category.'
            : 'Deleting this thought is permanent and cannot be undone.'
        }
        confirmText="Confirm Delete"
        cancelText="Keep It"
        onConfirm={() => {
          if (deleteTarget) {
            if (deleteTarget.type === 'category') {
              executeDeleteCategory(deleteTarget.id);
            } else {
              executeDeleteNote(deleteTarget.id);
            }
          }
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
