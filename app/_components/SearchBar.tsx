"use client";

import { Search, X } from "lucide-react";

export const SearchBar: React.FC<{
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClear: () => void;
}> = ({ searchQuery, onSearchChange, onClear }) => {
  return (
    <div className="p-4 lg:p-6 bg-card border-b border-border shadow-sm">
      <div className="max-w-4xl">
        <h2 className="text-lg font-semibold text-text-primary mb-3">
          Global search
        </h2>
        
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="
              w-full px-4 py-3 pr-24 
              border border-input rounded-xl 
              focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent 
              transition-base 
              text-text-primary bg-background
              placeholder:text-text-tertiary 
              shadow-sm
            "
          />
          
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            {searchQuery && (
              <button
                onClick={onClear}
                className="p-2 hover:bg-muted rounded-lg transition-base"
                aria-label="Clear search"
              >
                <X size={18} className="text-text-secondary" />
              </button>
            )}
            
            <button 
              className="
                p-2 bg-primary hover:bg-primary-hover 
                text-primary-foreground rounded-lg 
                transition-base shadow-sm
              "
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};