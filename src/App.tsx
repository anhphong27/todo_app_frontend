import { useState, useEffect } from 'react';
import { Note, Category, SubscriptionPlan, User, ActiveTab, SortOption, NoteStatus } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { NoteEditor } from './components/NoteEditor';
import { NoteCard } from './components/NoteCard';
import { AnalyticsView } from './components/AnalyticsView';
import { AuthView } from './components/AuthView';
import { PricingView } from './components/PricingView';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { api } from './api';
import { Analytics } from '@vercel/analytics/react';

const STORAGE_KEY_USER = 'notesapp_user_v1';

export default function App() {
  // --- States ---
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'All' | NoteStatus>('All');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => window.innerWidth < 768);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');
  const [activeTab, setActiveTab] = useState<ActiveTab>('Auth');
  const [user, setUser] = useState<User>({
    username: '',
    isLoggedIn: false,
    plan: 'Free',
    notesCount: 0,
    noteLimit: 10
  });

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'category' | 'note'; id: number } | null>(null);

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

  // Fetch Data
  const fetchData = async () => {
    try {
      const [fetchedTasks, fetchedCategories, fetchedStats] = await Promise.all([
        api.tasks.list(),
        api.categories.list(),
        api.dashboard.stats()
      ]);
      setNotes(fetchedTasks);
      setCategories(fetchedCategories);
      setUser(prev => {
        const updatedUser = { 
          ...prev, 
          notesCount: fetchedTasks.length,
          plan: fetchedStats.account_info.is_pro ? 'Pro' as SubscriptionPlan : 'Free' as SubscriptionPlan,
          noteLimit: fetchedStats.account_info.quota_limit,
          taskStatistics: fetchedStats.task_statistics
        };
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
        return updatedUser;
      });
    } catch (err) {
      console.error("Failed to fetch data", err);
      triggerToast('Failed to sync with backend.', 'error');
    }
  };

  // --- Initialize data from LocalStorage/Backend ---
  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEY_USER);
    const token = localStorage.getItem('access_token');
    
    if (savedUser && token) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      if (parsedUser.isLoggedIn) {
        setActiveTab('Home');
        fetchData();
      }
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
  const noteCapacity = user.noteLimit;
  const activeNotesCount = notes.length;
  const isCapacityReached = activeNotesCount >= noteCapacity;

  // --- Save / Update Note ---
  const handleSaveNote = async (noteData: {
    title: string;
    description: string;
    category: number | null;
    status: NoteStatus;
  }) => {
    try {
      if (editingNote) {
        await api.tasks.update(editingNote.id, noteData);
        setEditingNote(null);
        triggerToast('Thought updated successfully!', 'success');
      } else {
        if (isCapacityReached) {
          triggerToast('Capacity limit reached! Expand your workspace on the Pricing tab.', 'error');
          return;
        }
        await api.tasks.create(noteData);
        triggerToast('New thought added to your garden!', 'success');
      }
      fetchData();
    } catch (err) {
      triggerToast('Failed to save note.', 'error');
    }
  };

  // --- Delete Note ---
  const handleDeleteNote = (id: number) => {
    setDeleteTarget({ type: 'note', id });
  };

  const executeDeleteNote = async (id: number) => {
    try {
      await api.tasks.delete(id);
      triggerToast('Thought removed from garden.', 'info');
      fetchData();
    } catch (err) {
      triggerToast('Failed to delete note.', 'error');
    }
  };

  // --- Add Category ---
  const handleAddCategory = async (name: string, icon: string, color: string) => {
    try {
      await api.categories.create({ name });
      triggerToast(`Category "${name}" created!`, 'success');
      fetchData();
    } catch (err) {
      triggerToast('Failed to create category.', 'error');
    }
  };

  // --- Edit Category ---
  const handleEditCategory = async (id: number, name: string, icon: string, color: string) => {
    try {
      await api.categories.update(id, { name });
      triggerToast(`Category "${name}" updated!`, 'success');
      fetchData();
    } catch (err) {
      triggerToast('Failed to update category.', 'error');
    }
  };

  // --- Delete Category ---
  const handleDeleteCategory = (id: number) => {
    setDeleteTarget({ type: 'category', id });
  };

  const executeDeleteCategory = async (id: number) => {
    try {
      await api.categories.delete(id);
      if (selectedCategoryId === id) {
        setSelectedCategoryId(null);
      }
      triggerToast('Category deleted successfully!', 'info');
      fetchData();
    } catch (err) {
      triggerToast('Failed to delete category.', 'error');
    }
  };

  // --- Update Plan ---
  const handleUpdatePlan = async () => {
    try {
      const res = await api.payments.upgrade();
      const updatedUser = { ...user, plan: 'Pro' as SubscriptionPlan, noteLimit: res.new_note_limit || 100 };
      setUser(updatedUser);
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
      triggerToast('Subscribed to Pro! Notes limit increased.', 'success');
      fetchData();
    } catch (err: any) {
      triggerToast(err.message || 'Failed to upgrade plan.', 'error');
    }
  };

  // --- Auth Handlers ---
  const handleLoginSuccess = (username: string) => {
    const updatedUser = {
      ...user,
      username,
      isLoggedIn: true,
    };
    setUser(updatedUser);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    setActiveTab('Home');
    triggerToast('Access granted. Welcome back!', 'success');
    fetchData();
  };

  const handleLogout = async () => {
    try {
      const refresh = localStorage.getItem('refresh_token');
      if (refresh) {
        await api.auth.logout({ refresh_token: refresh });
      }
    } catch (err) {
      console.error('Logout API failed', err);
    }
    const updatedUser = {
      username: '',
      isLoggedIn: false,
      plan: 'Free' as SubscriptionPlan,
      notesCount: 0,
      noteLimit: 10,
    };
    setUser(updatedUser);
    setNotes([]);
    setCategories([]);
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setActiveTab('Auth');
    triggerToast('Logged out of workspace safely.', 'info');
  };

  // --- Filter and Sort Logic ---
  const getFilteredAndSortedNotes = () => {
    // 1. Filter by Selected Category
    let filtered = notes;
    if (selectedCategoryId !== null) {
      filtered = notes.filter((n) => n.category === selectedCategoryId);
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
          n.description.toLowerCase().includes(q)
      );
    }

    // 3. Sort by SortOption
    return [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortBy === 'date-asc') {
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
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

  // If not logged in, show full screen auth page
  if (!user.isLoggedIn) {
    return (
      <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#fbf9f8] dark:bg-[#121312] transition-colors duration-300 p-4 relative font-sans">
        <div className="absolute top-6 right-6">
          <button
            onClick={handleToggleTheme}
            className="p-2.5 rounded-[24px] border border-[#eae8e7] dark:border-zinc-800 bg-[#fcfaf9] dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200 transition-colors shadow-sm cursor-pointer"
            title="Toggle theme"
          >
            {theme === 'light' ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707-.707m12.728 0l-.707.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            )}
          </button>
        </div>

        <AuthView
          onLoginSuccess={handleLoginSuccess}
          isLoggedIn={user.isLoggedIn}
          currentUserEmail={user.username}
          onLogout={handleLogout}
          user={user}
        />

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
                  ? 'bg-red-55 border-red-100 text-red-600 dark:bg-red-950/20 dark:border-red-900/30 dark:text-red-400'
                  : 'bg-orange-50 border-orange-100 text-[#D27D56] dark:bg-[#D27D56]/20 dark:border-[#D27D56]/30 dark:text-[#FE9358]'
              }`}
            >
              <span>{toastMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#fbf9f8] dark:bg-[#121312] text-[#333333] dark:text-zinc-200 font-sans antialiased overflow-hidden select-none transition-colors duration-300 relative">
      {/* Mobile Sidebar Overlay */}
      {!isSidebarCollapsed && (
        <div 
          className="md:hidden fixed inset-0 bg-black/20 dark:bg-black/40 z-30 backdrop-blur-sm transition-opacity"
          onClick={() => setIsSidebarCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed md:relative z-40 h-full transition-all duration-300 ease-in-out ${isSidebarCollapsed ? 'w-0 opacity-0 -translate-x-full overflow-hidden' : 'w-64 opacity-100 translate-x-0'}`}>
        <Sidebar
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(id) => {
            setSelectedCategoryId(id);
            setEditingNote(null);
            setActiveTab('Home');
            if (window.innerWidth < 768) setIsSidebarCollapsed(true);
          }}
          onAddCategory={handleAddCategory}
          onEditCategory={handleEditCategory}
          onDeleteCategory={handleDeleteCategory}
          onOpenSettings={() => {
            setActiveTab('Pricing');
            triggerToast('Settings -> Upgrade Options.', 'info');
          }}
          onOpenHelp={() => {
            triggerToast('Help: Click headers to navigate!', 'info');
          }}
          onCreateNote={() => {
            setIsCreatingNote(true);
            setActiveTab('Home');
            if (window.innerWidth < 768) setIsSidebarCollapsed(true);
          }}
        />
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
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
          userEmail={user.username}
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

        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6 bg-[#fbf9f8] dark:bg-[#121312] transition-colors duration-300">
          <div className="max-w-[1200px] mx-auto">
            {activeTab === 'Home' && (
              <div className="space-y-6">
                {user.plan === 'Free' && (
                  <div className="bg-[#f0eded] dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600 dark:text-zinc-400 transition-colors duration-300">
                    <div className="flex items-center gap-2">
                      <span className="text-[#4A5D4E] dark:text-[#BFE982] font-bold">Plan: Free</span>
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

                <div className="flex justify-between items-baseline mb-4 mt-8 pt-2">
                  <h3 className="text-2xl font-display font-bold italic text-[#1b1c1c] dark:text-zinc-100 tracking-tight transition-colors">
                    {selectedCategoryId !== null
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
                        const noteCat = categories.find((c) => c.id === note.category) || categories[0];
                        return (
                          <NoteCard
                              key={note.id}
                              note={note}
                              category={noteCat}
                              onEdit={setEditingNote}
                              onDelete={handleDeleteNote}
                          />
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Analytics' && (
              <AnalyticsView user={user} />
            )}

            {activeTab === 'Pricing' && (
              <PricingView
                user={user}
                onUpdatePlan={handleUpdatePlan}
              />
            )}

            {activeTab === 'Auth' && (
              <AuthView
                onLoginSuccess={handleLoginSuccess}
                isLoggedIn={user.isLoggedIn}
                currentUserEmail={user.username}
                onLogout={handleLogout}
                user={user}
              />
            )}
          </div>
        </div>
      </div>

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
            ? 'Deleting this category is permanent.'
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
      <Analytics />
    </div>
  );
}
