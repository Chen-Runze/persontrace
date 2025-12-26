import React from 'react';
import { Camera, AlertCircle, Video } from 'lucide-react';
import { SearchResultItem, CameraFeed } from '../types';

interface MainDisplayProps {
  isSearching: boolean;
  hasSearched: boolean;
  results: SearchResultItem[];
  defaultFeeds: CameraFeed[];
}

const MainDisplay: React.FC<MainDisplayProps> = ({ isSearching, hasSearched, results, defaultFeeds }) => {
  // Scenario 1: Idle State (4 Grid Live Feeds)
  if (!hasSearched) {
    return (
      <div className="w-full h-full bg-black rounded-xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col relative">
        <div className="absolute top-4 left-4 z-10 bg-black/60 px-3 py-1 rounded text-sm font-mono text-green-400 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          系统监控中 - 4路信号接入
        </div>
        <div className="grid grid-cols-2 grid-rows-2 h-full w-full gap-0.5 bg-slate-800">
          {defaultFeeds.map((feed) => (
            <div key={feed.id} className="relative group overflow-hidden bg-slate-900">
              <img 
                src={feed.placeholder} 
                alt={feed.name} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute top-2 right-2 bg-black/50 px-2 py-0.5 text-xs rounded text-slate-300">
                {feed.name}
              </div>
              <div className="absolute bottom-2 left-2 flex items-center gap-1 text-green-500 text-xs font-bold">
                 <Camera size={12} /> REC
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Scenario 2: Search Results
  // Sort results: Live match first, then history
  const liveMatch = results.find(r => r.isLive);
  const historyMatches = results.filter(r => !r.isLive);

  return (
    <div className="w-full h-full bg-slate-950 rounded-xl border border-blue-900/50 shadow-2xl flex flex-col p-4 gap-4 overflow-hidden relative">
        {/* Loading Overlay */}
        {isSearching && (
            <div className="absolute inset-0 z-50 bg-black/80 flex flex-col items-center justify-center text-blue-400">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <div className="font-mono text-lg animate-pulse">正在全网溯源分析中...</div>
            </div>
        )}

      {/* Primary Display (Live or Most Recent) */}
      <div className="flex-1 relative bg-black rounded-lg overflow-hidden border-2 border-slate-700">
        {liveMatch ? (
          <>
            <img src={liveMatch.thumbnailUrl} alt="Live Match" className="w-full h-full object-cover" />
            <div className="absolute top-0 left-0 w-full h-full border-4 border-red-600/70 animate-pulse pointer-events-none"></div>
            <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-1 rounded font-bold flex items-center gap-2 shadow-lg">
              <AlertCircle size={18} />
              实时目标捕获
            </div>
            <div className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 rounded text-lg font-mono text-white">
              {liveMatch.location}
            </div>
          </>
        ) : (
             // If no live match, show the first history match prominently, or a placeholder
            historyMatches.length > 0 ? (
                <>
                    <img src={historyMatches[0].thumbnailUrl} alt="History Match" className="w-full h-full object-cover grayscale-[20%]" />
                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-1 rounded font-bold flex items-center gap-2 shadow-lg">
                        <Video size={18} />
                        历史回放
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/70 px-3 py-1 rounded text-lg font-mono text-white">
                        {historyMatches[0].timestamp} - {historyMatches[0].location}
                    </div>
                </>
            ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-500">
                    无匹配画面
                </div>
            )
        )}
      </div>

      {/* Secondary Strip (History) */}
      <div className="h-32 flex-shrink-0 flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {historyMatches.map((item, idx) => (
            <div key={item.id} className="h-full aspect-video bg-slate-800 rounded border border-slate-600 relative flex-shrink-0 cursor-pointer hover:ring-2 ring-blue-500 transition-all">
                <img src={item.thumbnailUrl} alt="History" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                <div className="absolute bottom-0 left-0 w-full bg-black/80 text-[10px] p-1 text-center truncate">
                    {item.timestamp.split(' ')[1]} {item.location}
                </div>
                <div className="absolute top-1 right-1 bg-blue-900/80 text-[10px] px-1 rounded text-blue-200">
                    #{idx + 1}
                </div>
            </div>
        ))}
        {historyMatches.length === 0 && !liveMatch && (
             <div className="h-full w-full flex items-center justify-center text-slate-600 italic">
                暂无历史记录
            </div>
        )}
      </div>
    </div>
  );
};

export default MainDisplay;
