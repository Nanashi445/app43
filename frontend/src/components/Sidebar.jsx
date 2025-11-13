import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, TrendingUp, Clock, Heart, Play, Grid } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { cn } from '../lib/utils';

const Sidebar = () => {
  const { language, sidebarOpen } = useApp();
  const location = useLocation();
  const t = translations[language];

  const menuItems = [
    { path: '/', icon: Home, label: t.home },
    { path: '/trending', icon: TrendingUp, label: t.trending },
    { path: '/watch-later', icon: Clock, label: t.watchLater },
    { path: '/liked', icon: Heart, label: t.likedVideos },
    { path: '/autoplay', icon: Play, label: t.autoplay },
    { path: '/categories', icon: Grid, label: t.allCategories },
  ];

  if (!sidebarOpen) return null;

  return (
    <aside className="fixed left-0 top-[73px] bottom-0 w-64 bg-white dark:bg-[#0f1419] border-r border-gray-200 dark:border-gray-800 overflow-y-auto z-40">
      <nav className="py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-6 py-3 transition-colors",
                isActive
                  ? "bg-cyan-500/10 text-cyan-500 border-r-4 border-cyan-500"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;