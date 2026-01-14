// app/page.tsx

"use client"

import React, { useState } from 'react';
import { 
  ChevronRight,  
} from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { Header } from './components/Header';
import { sideBarData } from './components/sidebar/data';
import { Sidebar } from './components/sidebar/SideBar';
import { FileDetailsView } from './components/FileDetailsView';
import { EmptyState } from './components/EmptyState';
import { SideBarTextType } from './components/sidebar/types';

// ==================== MAIN VIEW COMPONENT ====================
const MainView: React.FC<{
  selectedFile: SideBarTextType | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
}> = ({ selectedFile, searchQuery, onSearchChange, onSearchClear }) => {
  return (
    <main className="flex-1 flex flex-col overflow-hidden bg-linear-to-br from-white to-slate-50">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onClear={onSearchClear}
      />

      <div className="flex-1 overflow-auto p-4 lg:p-6">
        {selectedFile ? (
          <FileDetailsView file={selectedFile} />
        ) : (
          <EmptyState />
        )}
      </div>
    </main>
  );
};

// ==================== MAIN APP COMPONENT ====================
const Page: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<SideBarTextType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleFileSelect = (item: SideBarTextType) => {
    setSelectedFile(item);
    if (window.innerWidth < 768) {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-linear-to-br from-slate-50 to-slate-100 overflow-hidden">
      <Header onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          navData={sideBarData}
          onFileSelect={handleFileSelect}
          selectedId={selectedFile?.id || null}
        />

        <Sidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          isMobile={true}
          navData={sideBarData}
          onFileSelect={handleFileSelect}
          selectedId={selectedFile?.id || null}
        />

        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-white hover:bg-amber-50 border border-slate-200 rounded-r-lg shadow-md transition-all duration-200 group"
          >
            <ChevronRight size={20} className="text-slate-600 group-hover:text-amber-600" />
          </button>
        )}

        <MainView
          selectedFile={selectedFile}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchClear={() => setSearchQuery('')}
        />
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default Page;