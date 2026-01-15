"use client";

import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { NavigationItem } from "../nav/nav";
import { SideBarTextType } from "./types";

export const Sidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  isMobile?: boolean;
  navData: SideBarTextType[];
  onFileSelect: (item: SideBarTextType) => void;
  selectedId: string | null;
}> = ({ isOpen, onClose, isMobile = false, navData, onFileSelect, selectedId }) => {
  
  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 gradient-primary text-primary-foreground">
        <h2 className="font-semibold text-base tracking-wide flex items-center gap-2">
          <ChevronRight size={18} />
          Navigation
        </h2>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-white/20 rounded-lg transition-base"
          aria-label={isMobile ? "Close sidebar" : "Collapse sidebar"}
        >
          {isMobile ? <X size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      
      {/* Subheader */}
      <div className="p-4 bg-muted border-b border-border">
        <div className="text-xs font-medium text-text-secondary uppercase tracking-wide">
          Global search
        </div>
      </div>
      
      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-3 custom-scrollbar">
        {navData.map((item) => (
          <NavigationItem
            key={item.id}
            item={item}
            level={0}
            onFileSelect={onFileSelect}
            selectedId={selectedId}
          />
        ))}
      </div>
      
      {/* Footer */}
      <div className="p-4 border-t border-border bg-surface-elevated">
        <button 
          className="
            flex items-center gap-3 w-full px-3 py-2.5 
            hover:bg-card rounded-lg 
            transition-base group
          "
        >
          <Calendar size={18} className="text-secondary" />
          <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary">
            Scheduler
          </span>
        </button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {isOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-foreground/50 z-40 lg:hidden backdrop-blur-sm"
              onClick={onClose}
              aria-hidden="true"
            />
            
            {/* Sidebar */}
            <aside className="fixed top-0 left-0 bottom-0 w-80 bg-card z-50 lg:hidden shadow-xl animate-slide-in-right">
              {sidebarContent}
            </aside>
          </>
        )}
      </>
    );
  }

  return (
    <aside
      className={`
        ${isOpen ? 'w-72' : 'w-0'}
        hidden lg:block
        bg-card border-r border-border shadow-sm
        transition-smooth overflow-hidden
      `}
    >
      {sidebarContent}
    </aside>
  );
};