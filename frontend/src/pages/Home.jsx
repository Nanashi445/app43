import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { mockVideos, categories } from '../data/mockData';
import VideoCard from '../components/VideoCard';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

const Home = () => {
  const { language } = useApp();
  const t = translations[language];
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredVideos = selectedCategory === 'all'
    ? mockVideos
    : mockVideos.filter(video => {
        const categoryMap = {
          'doraemon': 'Doraemon',
          'shin-chan': 'Crayon Shin-chan',
          'hattori': 'Ninja Hattori-kun',
          'maruko': 'Chibi Maruko-chan',
        };
        return video.category === categoryMap[selectedCategory];
      });

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              "whitespace-nowrap transition-all",
              selectedCategory === category.id
                ? "bg-cyan-500 hover:bg-cyan-600 text-white"
                : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            )}
          >
            {language === 'id' ? category.name : category.nameEn}
          </Button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {language === 'id' ? 'Tidak ada video ditemukan' : 'No videos found'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;