import React, { useState, useEffect } from 'react';
import MainDisplay from './components/MainDisplay';
import SearchPanel from './components/SearchPanel';
import SettingsPanel from './components/SettingsPanel';
import HistoryPanel from './components/HistoryPanel';
import { SearchResultItem, SearchSession, CameraFeed } from './types';

// Mock Data Generators
const LOCATIONS = ['东门广场 A区', '地下停车场 B2', '大厅入口 正门', '西侧走廊 2F', '电梯间 #3', '便利店门口'];
const FEED_IMAGES = [
  'https://picsum.photos/seed/cam1/800/450',
  'https://picsum.photos/seed/cam2/800/450',
  'https://picsum.photos/seed/cam3/800/450',
  'https://picsum.photos/seed/cam4/800/450',
];

const App: React.FC = () => {
  // --- State ---
  const [folderPath, setFolderPath] = useState('D:/Surveillance/History/2023_DATA');
  const [searchHistory, setSearchHistory] = useState<SearchSession[]>([]);
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Default Cameras
  const defaultFeeds: CameraFeed[] = [
    { id: 'cam1', name: 'CAM-01 东门', isOnline: true, placeholder: FEED_IMAGES[0] },
    { id: 'cam2', name: 'CAM-02 大厅', isOnline: true, placeholder: FEED_IMAGES[1] },
    { id: 'cam3', name: 'CAM-03 电梯', isOnline: true, placeholder: FEED_IMAGES[2] },
    { id: 'cam4', name: 'CAM-04 走廊', isOnline: true, placeholder: FEED_IMAGES[3] },
  ];

  // --- Search Logic ---
  const handleSearch = (query: { text?: string; image?: string }) => {
    if (isSearching) return;

    setIsSearching(true);
    setHasSearched(true);
    setSearchResults([]); // Clear previous results immediately

    // Simulate API Latency (1.5s)
    setTimeout(() => {
      const now = new Date();
      
      // 1. Generate LIVE Result (Always present as per requirement simulation)
      const liveResult: SearchResultItem = {
        id: `res-live-${Date.now()}`,
        timestamp: now.toTimeString().split(' ')[0],
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
        isLive: true,
        thumbnailUrl: `https://picsum.photos/seed/live_${Date.now()}/800/450`,
      };

      // 2. Generate 5 History Results
      const historyResults: SearchResultItem[] = Array.from({ length: 5 }).map((_, i) => {
        const pastTime = new Date(now.getTime() - (i + 1) * 1000 * 60 * (Math.random() * 30 + 5)); // 5-30 mins ago
        return {
          id: `res-hist-${i}-${Date.now()}`,
          timestamp: pastTime.toLocaleString('zh-CN', { hour12: false }),
          location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
          isLive: false,
          thumbnailUrl: `https://picsum.photos/seed/hist_${i}_${Date.now()}/800/450`,
        };
      });

      const finalResults = [liveResult, ...historyResults];
      setSearchResults(finalResults);

      // 3. Add to History
      const newSession: SearchSession = {
        id: `sess-${Date.now()}`,
        queryType: query.image ? 'image' : 'text',
        queryContent: query.image || query.text || 'Unknown',
        timestamp: now.toLocaleString('zh-CN', { hour12: false }),
        resultCount: 6,
      };
      setSearchHistory(prev => [...prev, newSession]);

      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="w-screen h-screen bg-slate-950 text-slate-200 p-4 flex gap-4 overflow-hidden font-sans">
      
      {/* --- LEFT COLUMN (Dominant, 75-80%) --- */}
      <div className="flex-[4] flex flex-col gap-4 h-full min-w-0">
        
        {/* Left-Top: Main Display (Variable based on prompt requirements, large) */}
        {/* Requirement: 16:9 ratio, 70% area. We use flex-grow to take most vertical space */}
        <div className="flex-[5] min-h-0">
           <MainDisplay 
             isSearching={isSearching}
             hasSearched={hasSearched}
             results={searchResults}
             defaultFeeds={defaultFeeds}
           />
        </div>

        {/* Left-Bottom: Settings Panel */}
        <div className="h-16 flex-shrink-0">
          <SettingsPanel folderPath={folderPath} setFolderPath={setFolderPath} />
        </div>
      </div>

      {/* --- RIGHT COLUMN (Controls & History) --- */}
      <div className="flex-[1.2] flex flex-col gap-4 h-full min-w-[280px]">
        
        {/* Right-Top: Search Controls & Text Results */}
        {/* Prompt: Part 1 (Controls) & Part 2 (Text Results) */}
        <div className="flex-[3] min-h-0">
          <SearchPanel 
            onSearch={handleSearch} 
            isSearching={isSearching}
            currentResults={searchResults}
          />
        </div>

        {/* Right-Bottom: Search History */}
        <div className="flex-[1.5] min-h-0">
          <HistoryPanel history={searchHistory} />
        </div>
      </div>

    </div>
  );
};

export default App;
