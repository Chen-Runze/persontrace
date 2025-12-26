import React from 'react';
import { Folder, Save } from 'lucide-react';

interface SettingsPanelProps {
  folderPath: string;
  setFolderPath: (path: string) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ folderPath, setFolderPath }) => {
  return (
    <div className="w-full h-full bg-slate-800 rounded-lg p-3 shadow-lg border border-slate-700 flex flex-col justify-center gap-2">
      <div className="flex items-center gap-2 text-slate-400 text-sm font-bold">
        <Folder size={16} className="text-amber-500" />
        <span>数据源设置</span>
      </div>
      <div className="flex gap-2">
        <div className="flex-1 relative">
            <input 
                type="text" 
                value={folderPath}
                onChange={(e) => setFolderPath(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1.5 text-xs text-slate-300 font-mono focus:border-amber-500 outline-none truncate"
            />
            <div className="absolute right-2 top-1.5 text-[10px] text-slate-600 pointer-events-none">LOCAL</div>
        </div>
        <button className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1 rounded text-xs border border-slate-600 flex items-center gap-1 transition-colors">
            <Save size={12} />
            保存
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;
