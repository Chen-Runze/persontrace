import React from 'react';
import { History, FileText, Image as ImageIcon } from 'lucide-react';
import { SearchSession } from '../types';

interface HistoryPanelProps {
  history: SearchSession[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  return (
    <div className="w-full h-full bg-slate-800 rounded-lg p-3 shadow-lg border border-slate-700 flex flex-col overflow-hidden">
      <h3 className="text-xs font-bold text-slate-400 mb-2 flex items-center gap-2">
        <History size={14} className="text-purple-400" />
        历史查询记录
      </h3>
      
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin scrollbar-thumb-slate-600">
        {history.length === 0 ? (
            <div className="text-center text-slate-600 text-[10px] italic pt-4">暂无历史操作</div>
        ) : (
            history.slice().reverse().map((session) => (
                <div key={session.id} className="bg-slate-900/50 p-2 rounded border border-slate-700/50 flex items-center justify-between group hover:border-purple-500/30 transition-colors cursor-pointer">
                    <div className="flex items-center gap-2 overflow-hidden">
                        <div className={`p-1 rounded ${session.queryType === 'image' ? 'bg-indigo-900/50 text-indigo-300' : 'bg-emerald-900/50 text-emerald-300'}`}>
                            {session.queryType === 'image' ? <ImageIcon size={12} /> : <FileText size={12} />}
                        </div>
                        <div className="flex flex-col truncate">
                            <span className="text-xs text-slate-300 truncate font-medium">
                                {session.queryType === 'image' ? '图像特征检索' : session.queryContent}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">{session.timestamp.split(' ')[1]}</span>
                        </div>
                    </div>
                    <div className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-400 border border-slate-700">
                        匹配: {session.resultCount}
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
