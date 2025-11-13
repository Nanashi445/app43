import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useToast } from '../hooks/use-toast';

const Register = () => {
  const { language, login } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();
  const t = translations[language];
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: language === 'id' ? 'Error' : 'Error',
        description: language === 'id' ? 'Kata sandi tidak cocok' : 'Passwords do not match',
        variant: 'destructive',
      });
      return;
    }
    
    // Mock registration
    const mockUser = {
      id: Date.now().toString(),
      email: formData.email,
      username: formData.username,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username}`,
    };
    
    login(mockUser);
    toast({
      title: language === 'id' ? 'Berhasil mendaftar!' : 'Registration successful!',
      description: language === 'id' ? 'Akun Anda telah dibuat' : 'Your account has been created',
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
          <CardTitle className="text-2xl font-bold text-center">{t.register}</CardTitle>
          <CardDescription className="text-center">
            {language === 'id'
              ? 'Buat akun ShinDora Nesub baru'
              : 'Create a new ShinDora Nesub account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">{t.username}</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder={language === 'id' ? 'Masukkan nama pengguna' : 'Enter username'}
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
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
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t.confirmPassword}</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
              {t.register}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <span className="text-gray-600 dark:text-gray-400">{t.alreadyHaveAccount} </span>
            <Link to="/login" className="text-cyan-500 hover:text-cyan-600 font-medium">
              {t.login}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;