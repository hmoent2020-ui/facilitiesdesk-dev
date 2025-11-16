import { Search, X } from "lucide-react";

export const SearchBar: React.FC<{
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClear: () => void;
}> = ({ searchQuery, onSearchChange, onClear }) => {
  return (
    <div className="p-4 lg:p-6 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-4xl">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Global search</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full px-4 py-3 pr-24 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 text-slate-800 placeholder-slate-400 shadow-sm"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            {searchQuery && (
              <button
                onClick={onClear}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={18} className="text-slate-500" />
              </button>
            )}
            <button className="p-2 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-lg transition-all duration-200 shadow-sm">
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
