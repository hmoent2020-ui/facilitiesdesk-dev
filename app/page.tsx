// app/page.tsx
"use client"
import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SearchBar } from './_components/SearchBar';
import { Header } from './_components/Header';
import { sideBarData } from './_components/sidebar/data';
import { Sidebar } from './_components/sidebar/SideBar';
import { FileDetailsView } from './_components/FileDetailsView';
import { EmptyState } from './_components/EmptyState';
import { SideBarTextType } from './_components/sidebar/types';

// ==================== MAIN VIEW COMPONENT ====================
const MainView: React.FC<{
  selectedFile: SideBarTextType | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchClear: () => void;
}> = ({ selectedFile, searchQuery, onSearchChange, onSearchClear }) => {
  return (
    <main className="flex-1 flex flex-col overflow-hidden bg-linear-to-br from-background to-surface-elevated">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onClear={onSearchClear}
      />
      <div className="flex-1 overflow-auto p-4 lg:p-6 custom-scrollbar">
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
    <div className="h-screen flex flex-col bg-gradient-to-br from-surface-base to-surface-elevated overflow-hidden">
      <Header onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
      
      <div className="flex-1 flex overflow-hidden relative">
        {/* Desktop Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          navData={sideBarData}
          onFileSelect={handleFileSelect}
          selectedId={selectedFile?.id || null}
        />

        {/* Mobile Sidebar */}
        <Sidebar
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          isMobile={true}
          navData={sideBarData}
          onFileSelect={handleFileSelect}
          selectedId={selectedFile?.id || null}
        />

        {/* Sidebar Toggle Button (Desktop) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 bg-card hover:bg-secondary-muted border border-border rounded-r-lg shadow-md transition-base group focus-ring"
            aria-label="Open sidebar"
          >
            <ChevronRight size={20} className="text-text-secondary group-hover:text-secondary" />
          </button>
        )}

        {/* Main Content Area */}
        <MainView
          selectedFile={selectedFile}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchClear={() => setSearchQuery('')}
        />
      </div>
    </div>
  );
};

export default Page;