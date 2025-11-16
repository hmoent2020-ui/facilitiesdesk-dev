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
      <div className="flex items-center justify-between p-4 bg-linear-to-r from-amber-600 to-orange-600 text-white">
        <h2 className="font-semibold text-base tracking-wide flex items-center gap-2">
          <ChevronRight size={18} />
          Navigation
        </h2>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
        >
          {isMobile ? <X size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <div className="text-xs font-medium text-slate-600 mb-2 tracking-wide uppercase">
          Global search
        </div>
      </div>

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

      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <button className="flex items-center gap-3 w-full px-3 py-2.5 hover:bg-white rounded-lg transition-all duration-200 group">
          <Calendar size={18} className="text-amber-600" />
          <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Scheduler</span>
        </button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm"
              onClick={onClose}
            />
            <aside className="fixed top-0 left-0 bottom-0 w-80 bg-white z-50 lg:hidden shadow-2xl">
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
        bg-white border-r border-slate-200 shadow-sm
        transition-all duration-300 ease-in-out overflow-hidden
      `}
    >
      {sidebarContent}
    </aside>
  );
};