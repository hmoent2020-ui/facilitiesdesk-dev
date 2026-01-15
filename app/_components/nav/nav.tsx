"use client";

import { ChevronDown, ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import { useState } from "react";
import { SideBarTextType } from "../sidebar/types";

// ==================== NAVIGATION ITEM COMPONENT ====================
export const NavigationItem: React.FC<{
  item: SideBarTextType;
  level: number;
  onFileSelect: (item: SideBarTextType) => void;
  selectedId: string | null;
}> = ({ item, level, onFileSelect, selectedId }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (item.type === 'folder') {
      setIsExpanded(!isExpanded);
    } else {
      onFileSelect(item);
    }
  };

  const isSelected = selectedId === item.id;

  return (
    <div className="select-none">
      <div
        className={`
          flex items-center gap-2 px-3 py-2.5 cursor-pointer 
          transition-base rounded-lg mx-2 group
          ${isSelected 
            ? 'bg-primary-muted text-primary shadow-sm border border-primary/20' 
            : 'hover:bg-muted text-text-secondary hover:text-text-primary'
          }
        `}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
        onClick={handleClick}
      >
        {hasChildren && (
          <button className="p-0.5 hover:bg-surface-elevated rounded transition-base">
            {isExpanded ? (
              <ChevronDown size={16} className="text-text-tertiary" />
            ) : (
              <ChevronRight size={16} className="text-text-tertiary" />
            )}
          </button>
        )}
        
        {!hasChildren && item.type === 'folder' && (
          <div className="w-5" />
        )}
        
        {item.type === 'folder' ? (
          isExpanded ? (
            <FolderOpen size={18} className="text-secondary shrink-0" />
          ) : (
            <Folder size={18} className="text-secondary shrink-0" />
          )
        ) : (
          <File size={18} className="text-text-tertiary shrink-0" />
        )}
        
        <span className={`text-sm flex-1 truncate ${isSelected ? 'font-medium' : 'font-normal'}`}>
          {item.name}
        </span>
      </div>
      
      {isExpanded && hasChildren && (
        <div className="transition-smooth">
          {item.children?.map((child: SideBarTextType) => (
            <NavigationItem
              key={child.id}
              item={child}
              level={level + 1}
              onFileSelect={onFileSelect}
              selectedId={selectedId}
            />
          ))}
        </div>
      )}
    </div>
  );
};