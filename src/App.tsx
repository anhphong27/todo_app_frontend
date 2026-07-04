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
import { Info, Sparkles, CheckCircle, Heart, Trash } from 'lucide-react';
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
      // Normal category: show notes of that category that are NOT archived
      filtered = notes.filter((n) => n.categoryId === selectedCategoryId && n.status !== 'Archived');
    } else {
      // Home default: show all notes that are NOT archived
      filtered = notes.filter((n) => n.status !== 'Archived');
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
    <div className="flex h-screen bg-[#fbf9f8] text-[#333333] font-sans antialiased overflow-hidden select-none">
      {/* Sidebar (Full Height, Left) */}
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
        onOpenSettings={() => {
          setActiveTab('Pricing');
          triggerToast('Settings -> Upgrade Options.', 'info');
        }}
        onOpenHelp={() => {
          triggerToast('Help: Click headers to navigate or save a note with images!', 'info');
        }}
      />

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
          isLoggedIn={user.isLoggedIn}
          userEmail={user.email}
          onLogout={handleLogout}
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
                  ? 'bg-[#4A5D4E]/10 border-[#4A5D4E]/20 text-[#4A5D4E]'
                  : toastMessage.type === 'error'
                  ? 'bg-red-50 border-red-100 text-red-600'
                  : 'bg-orange-50 border-orange-100 text-[#D27D56]'
              }`}
            >
              <span>{toastMessage.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Canvas Routing */}
        <div className="flex-1 overflow-y-auto px-8 py-6 bg-[#fbf9f8]">
          <div className="max-w-[1200px] mx-auto">
            {activeTab === 'Home' && (
              <div className="space-y-6">
                {/* Simulated Limit Bar */}
                {user.plan === 'Seedling' && (
                  <div className="bg-[#f0eded] border border-[#eae8e7] rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="text-[#4A5D4E] font-bold">Plan: Seedling</span>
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

                {/* Composing Editor Section */}
                <NoteEditor
                  categories={categories}
                  selectedCategoryId={selectedCategoryId}
                  editingNote={editingNote}
                  onSaveNote={handleSaveNote}
                  onCancelEdit={() => setEditingNote(null)}
                  noteLimitReached={isCapacityReached}
                />

                {/* Grid Title / Count header */}
                <div className="flex justify-between items-baseline mb-4 mt-8 pt-2">
                  <h3 className="text-2xl font-display font-bold italic text-[#1b1c1c] tracking-tight">
                    {selectedCategoryId === 'cat-archives'
                      ? 'Archived Thoughts'
                      : selectedCategoryId
                      ? `${categories.find((c) => c.id === selectedCategoryId)?.name || 'Category'} Thoughts`
                      : 'Recent Thoughts'}
                  </h3>
                  <span className="text-xs text-gray-400 font-sans font-semibold">
                    Showing {visibleNotes.length} notes
                  </span>
                </div>

                {/* Notes Grid */}
                {visibleNotes.length === 0 ? (
                  <div className="py-16 text-center border-2 border-dashed border-gray-200 rounded-[24px] space-y-2">
                    <p className="text-sm font-semibold text-gray-500 font-display italic">No thoughts found in this garden.</p>
                    <p className="text-xs text-gray-400">Try creating a category, typing a new note, or clearing filters.</p>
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
    </div>
  );
}
