import { Bell, Calendar, LogOut, Menu, Settings, User } from "lucide-react";


export const Header: React.FC<{ onMenuToggle: () => void }> = ({ onMenuToggle }) => {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm z-30 relative">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu size={24} className="text-slate-700" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">MM</span>
            </div>
            <h1 className="text-xl lg:text-2xl font-semibold bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Facilities Desk
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group">
            <Calendar size={20} className="text-slate-600 group-hover:text-amber-600" />
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 relative group">
            <Bell size={20} className="text-slate-600 group-hover:text-amber-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-all duration-200 group hidden sm:block">
            <Settings size={20} className="text-slate-600 group-hover:text-amber-600" />
          </button>
          
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-slate-100 to-slate-50 rounded-lg border border-slate-200">
            <User size={18} className="text-slate-600" />
            <span className="text-sm font-medium text-slate-700">Super user</span>
          </div>
          
          <button className="p-2 hover:bg-rose-50 rounded-lg transition-all duration-200 group hidden sm:block">
            <LogOut size={20} className="text-slate-600 group-hover:text-rose-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
