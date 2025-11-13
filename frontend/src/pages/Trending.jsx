import React from 'react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { mockVideos } from '../data/mockData';
import VideoCard from '../components/VideoCard';
import { TrendingUp } from 'lucide-react';

const Trending = () => {
  const { language } = useApp();
  const t = translations[language];

  // Sort by views for trending
  const trendingVideos = [...mockVideos].sort((a, b) => b.views - a.views);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-cyan-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{t.trending}</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {trendingVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Trending;