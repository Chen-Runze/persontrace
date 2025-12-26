export interface SearchResultItem {
  id: string;
  timestamp: string;
  location: string;
  isLive: boolean;
  thumbnailUrl: string;
  videoUrl?: string; // In a real app, this would be the video stream
}

export interface SearchSession {
  id: string;
  queryType: 'text' | 'image';
  queryContent: string; // Text string or Image Data URL
  timestamp: string;
  resultCount: number;
}

export interface CameraFeed {
  id: string;
  name: string;
  isOnline: boolean;
  placeholder: string;
}
