
// app/_components/EmptyState.tsx
import { File } from "lucide-react";

export const EmptyState: React.FC = () => {
  return (
    <div className="bg-background flex flex-col items-center justify-center h-full text-center p-8">
      <div className="w-24 h-24 bg-secondary-muted rounded-full flex items-center justify-center mb-6 shadow-md">
        <File size={48} className="text-secondary" />
      </div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">No Item Selected</h3>
      <p className="text-text-secondary max-w-md">
        Select a file from the navigation menu to view its details and information.
      </p>
    </div>
  );
};