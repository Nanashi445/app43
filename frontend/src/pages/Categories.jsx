import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations, t } from '../utils/translations';
import { categories, mockVideos } from '../data/mockData';
import { Card } from '../components/ui/card';
import { Grid } from 'lucide-react';

const Categories = () => {
  const { language } = useApp();
  const navigate = useNavigate();
  const trans = translations[language];

  const getCategoryColor = (categoryId) => {
    const colors = {
      'doraemon': 'from-blue-500 to-blue-600',
      'shin-chan': 'from-red-500 to-red-600',
      'hattori': 'from-green-500 to-green-600',
      'maruko': 'from-orange-500 to-orange-600',
    };
    return colors[categoryId] || 'from-cyan-500 to-cyan-600';
  };

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return mockVideos.length;
    
    const categoryMap = {
      'doraemon': 'Doraemon',
      'shin-chan': 'Crayon Shin-chan',
      'hattori': 'Ninja Hattori-kun',
      'maruko': 'Chibi Maruko-chan',
    };
    
    return mockVideos.filter(v => v.category === categoryMap[categoryId]).length;
  };

  const handleCategoryClick = (categoryId) => {
    navigate(`/?category=${categoryId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Grid className="h-8 w-8 text-cyan-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          {trans.allCategories}
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const count = getCategoryCount(category.id);
          const categoryName = language === 'id' ? category.name : category.nameEn;
          
          return (
            <Card
              key={category.id}
              className="cursor-pointer group overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              onClick={() => handleCategoryClick(category.id)}
            >
              <div className={`h-32 bg-gradient-to-br ${getCategoryColor(category.id)} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <Grid className="h-16 w-16 text-white/80 relative z-10" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                  {categoryName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {count} {language === 'id' ? 'video' : 'videos'}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;