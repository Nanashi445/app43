import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { mockVideos } from '../data/mockData';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ChevronLeft, ChevronRight, Eye, Heart } from 'lucide-react';

const Autoplay = () => {
  const { language } = useApp();
  const navigate = useNavigate();
  const t = translations[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplayEnabled, setAutoplayEnabled] = useState(true);
  const currentVideo = mockVideos[currentIndex];

  useEffect(() => {
    if (autoplayEnabled) {
      const timer = setTimeout(() => {
        handleNext();
      }, 10000); // Auto-play next video after 10 seconds (in real app, after video ends)
      return () => clearTimeout(timer);
    }
  }, [currentIndex, autoplayEnabled]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < mockVideos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back to first video
    }
  };

  const title = language === 'id' ? currentVideo.title : currentVideo.titleEn;
  const description = language === 'id' ? currentVideo.description : currentVideo.descriptionEn;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {t.autoplay}
        </h1>
        <Button
          variant={autoplayEnabled ? 'default' : 'outline'}
          onClick={() => setAutoplayEnabled(!autoplayEnabled)}
          className={autoplayEnabled ? 'bg-cyan-500 hover:bg-cyan-600 text-white' : ''}
        >
          {autoplayEnabled
            ? (language === 'id' ? 'Autoplay Aktif' : 'Autoplay On')
            : (language === 'id' ? 'Autoplay Nonaktif' : 'Autoplay Off')}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Player */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-hidden bg-black">
            <div className="aspect-video">
              <iframe
                key={currentVideo.id}
                src={currentVideo.embedUrl}
                title={title}
                className="w-full h-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          </Card>

          {/* Video Info */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span>{currentVideo.views.toLocaleString()} {t.views}</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4" />
                <span>{currentVideo.likes.toLocaleString()}</span>
              </div>
              <span className="bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-3 py-1 rounded-full">
                {currentVideo.category}
              </span>
            </div>
            <Card className="p-4 bg-gray-50 dark:bg-gray-800/50">
              <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="flex-1"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              {t.previous}
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              {t.next}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Up Next List */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{t.upNext}</h3>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {mockVideos.map((video, index) => {
              const videoTitle = language === 'id' ? video.title : video.titleEn;
              const isActive = index === currentIndex;
              
              return (
                <Card
                  key={video.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isActive ? 'ring-2 ring-cyan-500' : ''
                  }`}
                  onClick={() => setCurrentIndex(index)}
                >
                  <div className="flex gap-3 p-2">
                    <div className="relative w-32 flex-shrink-0">
                      <img
                        src={video.thumbnail}
                        alt={videoTitle}
                        className="w-full h-18 object-cover rounded"
                      />
                      {video.episode && (
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">
                          EP {video.episode}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium line-clamp-2 mb-1 text-gray-900 dark:text-gray-100">
                        {videoTitle}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {video.category}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {video.views.toLocaleString()} {t.views}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Autoplay;