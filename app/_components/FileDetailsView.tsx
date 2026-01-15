// app/_components/FileDetailsView.tsx
import { File } from "lucide-react";
import { SideBarTextType } from "./sidebar/types";

export const FileDetailsView: React.FC<{ file: SideBarTextType }> = ({ file }) => {
  return (
    <div className="max-w-6xl bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
      {/* Header Section */}
      <div className="bg-surface-elevated p-6 border-b border-border">
        <div className="flex items-start gap-4">
          <div className="p-3 gradient-secondary rounded-xl shadow-md">
            <File size={28} className="text-secondary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-text-primary mb-2">{file.name}</h2>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-secondary-muted text-secondary rounded-full text-xs font-medium">
                {file.subtype}
              </span>
              {file.code && (
                <span className="px-3 py-1 bg-muted text-text-secondary rounded-full text-xs font-medium">
                  {file.code}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-surface-elevated border-b border-border">
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Subtype
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Code
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-text-secondary uppercase tracking-wider">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-muted transition-base">
              <td className="px-6 py-5 text-sm text-text-primary border-b border-border">
                {file.subtype || '-'}
              </td>
              <td className="px-6 py-5 text-sm font-mono text-text-secondary border-b border-border">
                {file.code || '-'}
              </td>
              <td className="px-6 py-5 text-sm text-text-primary border-b border-border">
                {file.description || 'No description available'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer Section */}
      <div className="p-6 bg-surface-elevated border-t border-border">
        <p className="text-sm text-text-secondary">
          Additional details and metadata for this item can be displayed here.
        </p>
      </div>
    </div>
  );
};