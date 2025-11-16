import { File } from "lucide-react";
import { SideBarTextType } from "./sidebar/types";

export const FileDetailsView: React.FC<{ file: SideBarTextType }> = ({ file }) => {
  return (
    <div className="max-w-6xl bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-linear-to-r from-slate-50 to-slate-100 p-6 border-b border-slate-200">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl shadow-md">
            <File size={28} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">{file.name}</h2>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                {file.subtype}
              </span>
              {file.code && (
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                  {file.code}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Subtype
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Code
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="hover:bg-slate-50 transition-colors">
              <td className="px-6 py-5 text-sm text-slate-700 border-b border-slate-100">
                {file.subtype || '-'}
              </td>
              <td className="px-6 py-5 text-sm font-mono text-slate-600 border-b border-slate-100">
                {file.code || '-'}
              </td>
              <td className="px-6 py-5 text-sm text-slate-700 border-b border-slate-100">
                {file.description || 'No description available'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-slate-50 border-t border-slate-200">
        <p className="text-sm text-slate-600">
          Additional details and metadata for this item can be displayed here.
        </p>
      </div>
    </div>
  );
};