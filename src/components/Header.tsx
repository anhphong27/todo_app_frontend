import React, { useState } from 'react';
import { Search, ChevronDown, Home, BarChart2, CreditCard, User, LogOut } from 'lucide-react';
import { ActiveTab, SortOption } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  isLoggedIn: boolean;
  userEmail: string;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onChangeTab,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  isLoggedIn,
  userEmail,
  onLogout,
}) => {
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const getSortLabel = (option: SortOption) => {
    switch (option) {
      case 'date-desc':
        return 'Create Date';
      case 'date-asc':
        return 'Oldest Date';
      case 'title-asc':
        return 'Title: A-Z';
      case 'title-desc':
        return 'Title: Z-A';
      default:
        return 'Create Date';
    }
  };

  return (
    <header className="h-16 border-b border-[#eae8e7] bg-[#fbf9f8] px-8 flex items-center justify-between shrink-0">
      {/* Search and Sort (Only visible or active if on Home screen) */}
      <div className="flex items-center gap-4 flex-1 max-w-lg">
        <div className="relative w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search notes by name"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 bg-[#f0eded] hover:bg-[#eae8e7] text-sm text-gray-700 rounded-full focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#4A5D4E] transition-all"
          />
        </div>

        {/* Sort Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowSortDropdown(!showSortDropdown)}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-[#f0eded] hover:bg-[#eae8e7] text-xs font-medium text-gray-700 rounded-full cursor-pointer transition-all"
          >
            <span>Filter: {getSortLabel(sortBy)}</span>
            <ChevronDown size={14} className={`text-gray-500 transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showSortDropdown && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
              <div className="absolute left-0 mt-1.5 w-44 bg-white border border-[#eae8e7] rounded-xl shadow-lg py-1.5 z-20 text-xs text-gray-700 animate-fadeIn">
                <button
                  onClick={() => {
                    onSortChange('date-desc');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] ${sortBy === 'date-desc' ? 'font-bold text-[#4A5D4E]' : ''}`}
                >
                  Create Date (Newest)
                </button>
                <button
                  onClick={() => {
                    onSortChange('date-asc');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] ${sortBy === 'date-asc' ? 'font-bold text-[#4A5D4E]' : ''}`}
                >
                  Create Date (Oldest)
                </button>
                <button
                  onClick={() => {
                    onSortChange('title-asc');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] ${sortBy === 'title-asc' ? 'font-bold text-[#4A5D4E]' : ''}`}
                >
                  Title (A to Z)
                </button>
                <button
                  onClick={() => {
                    onSortChange('title-desc');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-[#f6f3f2] ${sortBy === 'title-desc' ? 'font-bold text-[#4A5D4E]' : ''}`}
                >
                  Title (Z to A)
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Center text navigation as seen on pricing page */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => onChangeTab('Home')}
          className={`text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            activeTab === 'Home' ? 'text-[#4A5D4E] border-b-2 border-[#D27D56] pb-1 font-bold' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Workspace
        </button>
        <button
          onClick={() => onChangeTab('Analytics')}
          className={`text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            activeTab === 'Analytics' ? 'text-[#4A5D4E] border-b-2 border-[#D27D56] pb-1 font-bold' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Pulse
        </button>
        <button
          onClick={() => onChangeTab('Pricing')}
          className={`text-xs uppercase tracking-wider font-semibold cursor-pointer transition-all ${
            activeTab === 'Pricing' ? 'text-[#4A5D4E] border-b-2 border-[#D27D56] pb-1 font-bold' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Pricing
        </button>
      </div>

      {/* Right Navigation Icons */}
      <div className="flex items-center gap-4 pl-4 border-l border-[#eae8e7]">
        {/* Home Tab Icon */}
        <button
          onClick={() => onChangeTab('Home')}
          className={`p-2 rounded-lg relative cursor-pointer transition-all ${
            activeTab === 'Home' ? 'text-[#4A5D4E] bg-[#4A5D4E]/10' : 'text-gray-500 hover:text-[#4A5D4E]'
          }`}
          title="Notes Workspace"
        >
          <Home size={20} />
          {activeTab === 'Home' && (
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#4A5D4E]" />
          )}
        </button>

        {/* Analytics Tab Icon */}
        <button
          onClick={() => onChangeTab('Analytics')}
          className={`p-2 rounded-lg relative cursor-pointer transition-all ${
            activeTab === 'Analytics' ? 'text-[#4A5D4E] bg-[#4A5D4E]/10' : 'text-gray-500 hover:text-[#4A5D4E]'
          }`}
          title="Creative Pulse Analytics"
        >
          <BarChart2 size={20} />
          {activeTab === 'Analytics' && (
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#4A5D4E]" />
          )}
        </button>

        {/* Pricing Tab Icon */}
        <button
          onClick={() => onChangeTab('Pricing')}
          className={`p-2 rounded-lg relative cursor-pointer transition-all ${
            activeTab === 'Pricing' ? 'text-[#4A5D4E] bg-[#4A5D4E]/10' : 'text-gray-500 hover:text-[#4A5D4E]'
          }`}
          title="Membership Pricing"
        >
          <CreditCard size={20} />
          {activeTab === 'Pricing' && (
            <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#4A5D4E]" />
          )}
        </button>

        {/* User Account / Auth Toggle Tab Icon */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChangeTab('Auth')}
            className={`p-2 rounded-lg relative cursor-pointer transition-all ${
              activeTab === 'Auth' ? 'text-[#4A5D4E] bg-[#4A5D4E]/10' : 'text-gray-500 hover:text-[#4A5D4E]'
            }`}
            title={isLoggedIn ? `Account: ${userEmail}` : "Sign In / Register"}
          >
            <User size={20} />
            {isLoggedIn && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#D27D56] rounded-full border-2 border-[#fbf9f8]" />
            )}
            {activeTab === 'Auth' && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#4A5D4E]" />
            )}
          </button>

          {isLoggedIn && (
            <button
              onClick={onLogout}
              className="p-2 text-gray-400 hover:text-red-500 cursor-pointer transition-colors"
              title="Log Out"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
