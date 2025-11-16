"use client"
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
        className={`flex items-center gap-2 px-3 py-2.5 cursor-pointer transition-all duration-200 rounded-lg mx-2 group
          ${isSelected 
            ? 'bg-linear-to-r from-amber-100 to-orange-50 text-amber-900 shadow-sm' 
            : 'hover:bg-slate-50 text-slate-700 hover:text-slate-900'
          }`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
        onClick={handleClick}
      >
        {hasChildren && (
          <button className="p-0.5 hover:bg-slate-200 rounded transition-colors">
            {isExpanded ? (
              <ChevronDown size={16} className="text-slate-600" />
            ) : (
              <ChevronRight size={16} className="text-slate-600" />
            )}
          </button>
        )}
        
        {!hasChildren && item.type === 'folder' && (
          <div className="w-5" />
        )}

        {item.type === 'folder' ? (
          isExpanded ? (
            <FolderOpen size={18} className="text-amber-600 shrink-0" />
          ) : (
            <Folder size={18} className="text-amber-600 shrink-0" />
          )
        ) : (
          <File size={18} className="text-slate-400 shrink-0" />
        )}

        <span className={`text-sm flex-1 truncate ${isSelected ? 'font-medium' : 'font-normal'}`}>
          {item.name}
        </span>
      </div>

      {isExpanded && hasChildren && (
        <div className="transition-all duration-200">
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