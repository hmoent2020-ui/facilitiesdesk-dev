import { File } from "lucide-react";

export const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="w-24 h-24 bg-linear-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-6">
        <File size={48} className="text-amber-600" />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 mb-2">No Item Selected</h3>
      <p className="text-slate-600 max-w-md">
        Select a file from the navigation menu to view its details and information.
      </p>
    </div>
  );
};