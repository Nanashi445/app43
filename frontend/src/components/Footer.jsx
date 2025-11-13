import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { translations } from '../utils/translations';

const Footer = () => {
  const { language } = useApp();
  const t = translations[language];

  const socialLinks = [
    { name: 'TikTok', url: 'https://tiktok.com' },
    { name: 'Facebook', url: 'https://facebook.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
  ];

  const supportLinks = [
    { name: 'Trakteer', url: 'https://trakteer.id' },
    { name: 'Saweria', url: 'https://saweria.co' },
    { name: 'Ko-fi', url: 'https://ko-fi.com' },
    { name: 'Sociabuzz', url: 'https://sociabuzz.com' },
  ];

  const infoLinks = [
    { name: t.about, path: '/about' },
    { name: t.disclaimer, path: '/disclaimer' },
    { name: t.privacy, path: '/privacy' },
    { name: t.terms, path: '/terms' },
  ];

  return (
    <footer className="bg-white dark:bg-[#0f1419] border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Follow */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
              {t.follow}:
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
              {t.support}:
            </h3>
            <div className="flex flex-wrap gap-3">
              {supportLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3 text-gray-900 dark:text-gray-100">
              {t.links}:
            </h3>
            <div className="flex flex-wrap gap-3">
              {infoLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-600 dark:text-gray-400">{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;