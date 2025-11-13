import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { Card } from './ui/card';

const VideoCard = ({ video }) => {
  const { language } = useApp();
  const title = language === 'id' ? video.title : video.titleEn;
  
  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  return (
    <Link to={`/watch/${video.id}`} className="group">
      <Card className="overflow-hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <img
            src={video.thumbnail}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {video.episode && `EP ${video.episode}`}
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="font-semibold text-sm line-clamp-2 mb-2 text-gray-900 dark:text-gray-100">
            {title}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{formatViews(video.views)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="h-3 w-3" />
                <span>{formatViews(video.likes)}</span>
              </div>
            </div>
            <span className="text-xs bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-2 py-0.5 rounded">
              {video.category}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default VideoCard;