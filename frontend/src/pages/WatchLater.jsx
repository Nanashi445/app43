import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import VideoCard from '../components/VideoCard';
import { Clock } from 'lucide-react';
import { Card } from '../components/ui/card';

const WatchLater = () => {
  const { language, user } = useApp();
  const navigate = useNavigate();
  const t = translations[language];
  const [watchLaterVideos, setWatchLaterVideos] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    // In real app, fetch from backend
    // For now, empty list
    setWatchLaterVideos([]);
  }, [user, navigate]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Clock className="h-8 w-8 text-cyan-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{t.watchLater}</h1>
      </div>

      {watchLaterVideos.length === 0 ? (
        <Card className="p-12">
          <div className="text-center">
            <Clock className="h-16 w-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
              {language === 'id' ? 'Tidak ada video' : 'No videos'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {language === 'id'
                ? 'Video yang Anda simpan untuk ditonton nanti akan muncul di sini'
                : 'Videos you save to watch later will appear here'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {watchLaterVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchLater;