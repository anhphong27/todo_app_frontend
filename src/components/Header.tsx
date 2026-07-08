import React, { useState } from 'react';
import { Search, ChevronDown, Home, BarChart2, CreditCard, User, LogOut, Plus, Menu, Check, Lightbulb, Sun, Moon } from 'lucide-react';
import { ActiveTab, SortOption, NoteStatus } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  statusFilter: 'All' | NoteStatus;
  onStatusFilterChange: (status: 'All' | NoteStatus) => void;
  isLoggedIn: boolean;
  userEmail: string;
  onLogout: () => void;
  onCreateNoteClick: () => void;
  isSidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onChangeTab,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  statusFilter,
  onStatusFilterChange,
  isLoggedIn,
  userEmail,
  onLogout,
  onCreateNoteClick,
  isSidebarCollapsed,
  onToggleSidebar,
  theme,
  onToggleTheme,
}) => {
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const getSortLabel = (option: SortOption) => {
    switch (option) {
      case 'date-desc':
        return 'Newest';
      case 'date-asc':
        return 'Oldest';
      case 'title-asc':
        return 'Title A-Z';
      case 'title-desc':
        return 'Title Z-A';
      default:
        return 'Newest';
    }
  };

  const getPageTitleDetails = () => {
    switch (activeTab) {
      case 'Analytics':
        return {
          title: 'Creative Pulse Analytics',
          icon: <BarChart2 size={16} className="text-[#4A5D4E] dark:text-[#BFE982]" />,
        };
      case 'Pricing':
        return {
          title: 'Membership & Workspace Billing',
          icon: <CreditCard size={16} className="text-[#4A5D4E] dark:text-[#BFE982]" />,
        };
      case 'Auth':
        return {
          title: 'Profile & Account Settings',
          icon: <User size={16} className="text-[#4A5D4E] dark:text-[#BFE982]" />,
        };
      default:
        return null;
    }
  };

  const titleDetails = getPageTitleDetails();

  return (
    <header className="h-16 border-b border-[#eae8e7] dark:border-zinc-800 bg-[#fbf9f8] dark:bg-[#121312] px-3 md:px-6 flex items-center justify-between shrink-0 select-none transition-colors duration-300">
      {/* Left: Sidebar Toggle, Brand indicator (when collapsed), and conditional controls */}
      <div className="flex items-center gap-2 md:gap-4 flex-1 mr-2 md:mr-4">
        {/* Toggle Sidebar Button */}
        <button
          onClick={onToggleSidebar}
          className="p-2 text-gray-500 dark:text-zinc-400 hover:text-[#4A5D4E] dark:hover:text-[#BFE982] hover:bg-[#4A5D4E]/10 dark:hover:bg-[#BFE982]/10 rounded-xl cursor-pointer transition-all shrink-0"
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Menu size={18} />
        </button>

        {/* Collapsed Brand Indicator */}
        {isSidebarCollapsed && (
          <div
            onClick={() => onChangeTab('Home')}
            className="flex items-center gap-2 cursor-pointer transition-all duration-200 select-none shrink-0"
          >
            <span className="text-lg font-display font-bold text-[#4A5D4E] dark:text-[#BFE982] tracking-tight transition-colors">Note?</span>
          </div>
        )}

        {/* Adaptive Controls based on active tab */}
        {activeTab === 'Home' ? (
          <div className="flex items-center gap-1.5 md:gap-3 w-full max-w-xl animate-fadeIn">
            {/* Collapsed New Note CTA */}
            {isSidebarCollapsed && (
              <button
                onClick={onCreateNoteClick}
                className="p-2 bg-[#D27D56] hover:bg-[#b7613a] active:scale-[0.98] text-white rounded-xl flex items-center justify-center cursor-pointer transition-all shadow-md shadow-[#D27D56]/15 hover:shadow-lg shrink-0"
                title="Create new note"
              >
                <Plus size={16} />
              </button>
            )}

            {/* Search Input Box */}
            <div className="relative flex-1 min-w-[100px] md:min-w-[140px] max-w-[240px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500" size={14} />
              <input
                type="text"
                placeholder="Search thoughts..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 text-xs text-gray-700 dark:text-zinc-200 rounded-xl focus:outline-none focus:border-[#4A5D4E] dark:focus:border-[#BFE982] focus:ring-1 focus:ring-[#4A5D4E] dark:focus:ring-[#BFE982] transition-all"
              />
            </div>

            {/* Sort Filter Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowSortDropdown(!showSortDropdown);
                  setShowStatusDropdown(false);
                }}
                className="flex items-center gap-1 px-2 py-1.5 md:px-3 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 text-xs font-semibold text-gray-600 dark:text-zinc-400 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all select-none"
              >
                <span className="hidden md:inline">Sort: </span>
                <span>{getSortLabel(sortBy)}</span>
                <ChevronDown size={12} className="text-gray-400 transition-transform duration-200" />
              </button>

              {showSortDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
                  <div className="absolute left-0 mt-1.5 w-44 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-xl shadow-lg py-1.5 z-20 text-xs text-gray-700 dark:text-zinc-200 animate-fadeIn">
                    {([
                      { value: 'date-desc', label: 'Create Date (Newest)' },
                      { value: 'date-asc', label: 'Create Date (Oldest)' },
                      { value: 'title-asc', label: 'Title (A to Z)' },
                      { value: 'title-desc', label: 'Title (Z to A)' }
                    ] as const).map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          onSortChange(option.value);
                          setShowSortDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] dark:hover:bg-zinc-800 transition-colors flex items-center justify-between ${sortBy === option.value ? 'font-bold text-[#4A5D4E] dark:text-[#BFE982] bg-[#4A5D4E]/5 dark:bg-[#BFE982]/5' : ''}`}
                      >
                        <span>{option.label}</span>
                        {sortBy === option.value && <Check size={12} className="text-[#4A5D4E] dark:text-[#BFE982]" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Status Filter Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowStatusDropdown(!showStatusDropdown);
                  setShowSortDropdown(false);
                }}
                className="flex items-center gap-1 px-2 py-1.5 md:px-3 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 text-xs font-semibold text-gray-600 dark:text-zinc-400 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all select-none"
              >
                <span className="hidden md:inline">Status: </span>
                <span className="capitalize">{statusFilter.replace('_', ' ')}</span>
                <ChevronDown size={12} className="text-gray-400 transition-transform duration-200" />
              </button>

              {showStatusDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowStatusDropdown(false)} />
                  <div className="absolute left-0 mt-1.5 w-36 bg-white dark:bg-zinc-900 border border-[#eae8e7] dark:border-zinc-800 rounded-xl shadow-lg py-1.5 z-20 text-xs text-gray-700 dark:text-zinc-200 animate-fadeIn">
                    {(['All', 'pending', 'in_progress', 'done'] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() => {
                          onStatusFilterChange(status);
                          setShowStatusDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] dark:hover:bg-zinc-800 transition-colors flex items-center justify-between ${statusFilter === status ? 'font-bold text-[#4A5D4E] dark:text-[#BFE982] bg-[#4A5D4E]/5 dark:bg-[#BFE982]/5' : ''}`}
                      >
                        <span className="capitalize">{status.replace('_', ' ')}</span>
                        {statusFilter === status && <Check size={12} className="text-[#4A5D4E] dark:text-[#BFE982]" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          /* Sleek page header when not on Workspace */
          titleDetails && (
            <div className="flex items-center gap-2 text-xs font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider font-sans ml-2 animate-fadeIn">
              {titleDetails.icon}
              <span>{titleDetails.title}</span>
            </div>
          )
        )}
      </div>

      {/* Right: Segmented Navigation Control, Theme Toggle, and Logout */}
      <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
        <nav className="flex items-center gap-1 bg-[#f0eded]/60 dark:bg-zinc-900/60 p-1 rounded-xl border border-[#eae8e7]/60 dark:border-zinc-800/60 select-none">
          {[
            { id: 'Home', label: 'Workspace', icon: Home },
            { id: 'Analytics', label: 'Analytics', icon: BarChart2 },
            { id: 'Pricing', label: 'Plans', icon: CreditCard },
            { id: 'Auth', label: isLoggedIn ? 'Profile' : 'Sign In', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onChangeTab(tab.id as ActiveTab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-200 ${isActive
                    ? 'bg-white dark:bg-zinc-800 text-[#4A5D4E] dark:text-[#BFE982] shadow-sm font-bold scale-[1.02]'
                    : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200 hover:bg-white/40 dark:hover:bg-zinc-700/30'
                  }`}
                title={tab.label}
              >
                <Icon size={14} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          className="p-2 text-gray-500 dark:text-zinc-400 hover:text-[#4A5D4E] dark:hover:text-[#BFE982] hover:bg-[#4A5D4E]/10 dark:hover:bg-[#BFE982]/10 rounded-xl cursor-pointer transition-all"
          title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {isLoggedIn && (
          <button
            onClick={onLogout}
            className="p-2 text-gray-400 dark:text-zinc-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl cursor-pointer transition-colors"
            title="Log Out"
          >
            <LogOut size={15} />
          </button>
        )}
      </div>
    </header>
  );
};
