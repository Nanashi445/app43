import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useToast } from '../hooks/use-toast';

const Login = () => {
  const { language, login } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const t = translations[language];
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock login
    const mockUser = {
      id: '1',
      email: formData.email,
      username: formData.email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
    };
    
    login(mockUser);
    toast({
      title: language === 'id' ? 'Berhasil masuk!' : 'Login successful!',
      description: language === 'id' ? 'Selamat datang di ShinDora Nesub' : 'Welcome to ShinDora Nesub',
    });
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">{t.login}</CardTitle>
          <CardDescription className="text-center">
            {language === 'id'
              ? 'Masuk ke akun ShinDora Nesub Anda'
              : 'Login to your ShinDora Nesub account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t.email}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="contoh@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t.password}</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
              {t.login}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">{t.dontHaveAccount} </span>
            <Link to="/register" className="text-cyan-500 hover:text-cyan-600 font-medium">
              {t.register}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;