import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { User, Mail, Settings, LogOut } from 'lucide-react';

const Profile = () => {
  const { language, user, logout } = useApp();
  const navigate = useNavigate();
  const t = translations[language];

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{t.profile}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* User Info */}
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.avatar} alt={user.username} />
              <AvatarFallback className="text-2xl">
                {user.username?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {user.username}
              </h2>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Mail className="h-4 w-4" />
                <span>{user.email}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => navigate('/settings')}
            >
              <Settings className="h-4 w-4" />
              {t.settings}
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              {t.logout}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-500">0</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'id' ? 'Video Disukai' : 'Liked Videos'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-500">0</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'id' ? 'Tonton Nanti' : 'Watch Later'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-500">0</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {language === 'id' ? 'Komentar' : 'Comments'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;