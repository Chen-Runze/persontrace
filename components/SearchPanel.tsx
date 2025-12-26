import React, { useRef, useState } from 'react';
import { Search, Upload, X, Calendar, MapPin, Clock } from 'lucide-react';
import { SearchResultItem } from '../types';

interface SearchPanelProps {
  onSearch: (query: { text?: string; image?: string }) => void;
  isSearching: boolean;
  currentResults: SearchResultItem[];
}

const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, isSearching, currentResults }) => {
  const [textInput, setTextInput] = useState('');
  const [imageInput, setImageInput] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  // Time range state (mock only for UI)
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageInput(reader.result as string);
        setTextInput(''); // Clear text if image is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = () => {
    setImageInput(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSearchClick = () => {
    if (!textInput && !imageInput) return;
    onSearch({
      text: textInput || undefined,
      image: imageInput || undefined
    });
  };

  return (
    <div className="w-full h-full flex flex-col gap-2">
      {/* --- PART 1: Controls --- */}
      <div className="bg-slate-800 rounded-lg p-3 shadow-lg border border-slate-700 flex flex-col gap-3">
        <h2 className="text-sm font-bold text-blue-400 flex items-center gap-2">
           <Search size={16} /> 检索条件设定
        </h2>
        
        {/* Time Range */}
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/50 p-2 rounded border border-slate-700">
           <Calendar size={14} className="text-slate-500" />
           <span>时间范围:</span>
           <input 
             type="time" 
             value={startTime} 
             onChange={(e) => setStartTime(e.target.value)}
             className="bg-transparent border-b border-slate-600 focus:border-blue-500 outline-none w-16 text-center text-slate-200"
           />
           <span>至</span>
           <input 
             type="time" 
             value={endTime}
             onChange={(e) => setEndTime(e.target.value)}
             className="bg-transparent border-b border-slate-600 focus:border-blue-500 outline-none w-16 text-center text-slate-200"
           />
        </div>

        {/* Input Area */}
        <div className="flex gap-2 h-12">
            {/* Conditional Image Input */}
            {imageInput ? (
                <div className="relative aspect-square h-full bg-slate-900 rounded border border-slate-600 group">
                    <img 
                        src={imageInput} 
                        alt="Preview" 
                        className="w-full h-full object-cover rounded cursor-zoom-in"
                        onClick={() => setIsImageModalOpen(true)}
                    />
                    <button 
                        onClick={handleClearImage}
                        className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600 shadow-md"
                    >
                        <X size={12} />
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="h-full aspect-square flex items-center justify-center bg-slate-700 hover:bg-slate-600 rounded border border-slate-600 text-slate-300 transition-colors"
                    title="上传图片"
                >
                    <Upload size={20} />
                </button>
            )}
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
            />

            {/* Text Input (Variable Width) */}
            <input 
                type="text"
                value={textInput}
                onChange={(e) => {
                    setTextInput(e.target.value);
                    if(e.target.value) handleClearImage(); // Clear image if typing text
                }}
                disabled={!!imageInput}
                placeholder={imageInput ? "已选择图像模式" : "输入人物特征描述..."}
                className={`flex-1 bg-slate-900 border border-slate-600 rounded px-3 outline-none focus:border-blue-500 text-sm transition-all ${imageInput ? 'opacity-50 cursor-not-allowed' : ''}`}
            />

            {/* Search Button */}
            <button 
                onClick={handleSearchClick}
                disabled={isSearching}
                className="px-4 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold shadow-lg shadow-blue-900/20 active:transform active:scale-95 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-wait"
            >
                {isSearching ? '...' : '查询'}
            </button>
        </div>
      </div>

      {/* --- PART 2: Text Results --- */}
      <div className="flex-1 bg-slate-800 rounded-lg p-3 shadow-lg border border-slate-700 overflow-hidden flex flex-col">
         <h3 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider flex justify-between items-center">
            <span>动态轨迹日志</span>
            <span className="bg-slate-700 px-1.5 rounded text-[10px] text-slate-300">{currentResults.length} 条记录</span>
         </h3>
         
         <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-600">
            {currentResults.length === 0 ? (
                <div className="text-center text-slate-600 text-xs py-10">
                    等待查询指令...
                </div>
            ) : (
                currentResults.map((item) => (
                    <div key={item.id} className={`p-2 rounded border text-sm flex items-start gap-2 ${item.isLive ? 'bg-red-950/30 border-red-900/50' : 'bg-slate-700/30 border-slate-700'}`}>
                        {item.isLive ? (
                            <div className="min-w-[48px] text-red-500 font-black animate-pulse">
                                【实时】
                            </div>
                        ) : (
                            <div className="min-w-[48px] text-blue-300 font-mono text-xs mt-0.5 flex items-center gap-1">
                                <Clock size={10} />
                                {item.timestamp.split(' ')[1]}
                            </div>
                        )}
                        <div className="text-slate-200">
                            <span className="text-slate-400 text-xs mr-1">出现在</span>
                            <span className="font-medium text-amber-200 flex items-center gap-1 inline-flex">
                                <MapPin size={10} />
                                {item.location}
                            </span>
                        </div>
                    </div>
                ))
            )}
         </div>
      </div>

        {/* Modal for full image view */}
        {isImageModalOpen && imageInput && (
            <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-10" onClick={() => setIsImageModalOpen(false)}>
                <img src={imageInput} alt="Full view" className="max-w-full max-h-full rounded shadow-2xl border border-slate-600" />
                <button className="absolute top-5 right-5 text-white bg-slate-800 p-2 rounded-full">
                    <X size={24} />
                </button>
            </div>
        )}
    </div>
  );
};

export default SearchPanel;
