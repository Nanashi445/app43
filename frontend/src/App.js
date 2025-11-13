import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './contexts/AppContext';
import { AppProvider } from './contexts/AppContext';
import { Toaster } from './components/ui/toaster';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Autoplay from './pages/Autoplay';
import Categories from './pages/Categories';
import InfoPage from './pages/InfoPage';
import Trending from './pages/Trending';
import WatchLater from './pages/WatchLater';
import LikedVideos from './pages/LikedVideos';
import './App.css';

const Layout = ({ children }) => {
  const { sidebarOpen } = useApp();
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0d11] flex flex-col">
      <Header />
      <div className="flex flex-1 pt-[73px]">
        <Sidebar />
        <main className={`flex-1 p-6 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
          {children}
        </main>
      </div>
      <Footer />
      <Toaster />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/watch/:id" element={<Layout><VideoPlayer /></Layout>} />
          <Route path="/trending" element={<Layout><Trending /></Layout>} />
          <Route path="/watch-later" element={<Layout><WatchLater /></Layout>} />
          <Route path="/liked" element={<Layout><LikedVideos /></Layout>} />
          <Route path="/autoplay" element={<Layout><Autoplay /></Layout>} />
          <Route path="/categories" element={<Layout><Categories /></Layout>} />
          <Route path="/login" element={<Layout><Login /></Layout>} />
          <Route path="/register" element={<Layout><Register /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="/about" element={<Layout><InfoPage type="about" /></Layout>} />
          <Route path="/terms" element={<Layout><InfoPage type="terms" /></Layout>} />
          <Route path="/privacy" element={<Layout><InfoPage type="privacy" /></Layout>} />
          <Route path="/disclaimer" element={<Layout><InfoPage type="disclaimer" /></Layout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;