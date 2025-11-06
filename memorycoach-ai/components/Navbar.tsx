'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';
import { Brain, LogOut, Globe } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();

  if (!user) return null;

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <Brain className="w-8 h-8" />
            <span className="font-bold text-xl">MemoryCoach AI</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/dashboard" className="hover:text-purple-200 transition">
              {t('dashboard')}
            </Link>
            <Link href="/training" className="hover:text-purple-200 transition">
              {t('training')}
            </Link>
            <Link href="/progress" className="hover:text-purple-200 transition">
              {t('progress')}
            </Link>

            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center space-x-1 hover:text-purple-200 transition"
            >
              <Globe className="w-5 h-5" />
              <span>{language === 'en' ? 'EN' : 'हि'}</span>
            </button>

            <button
              onClick={logout}
              className="flex items-center space-x-1 hover:text-purple-200 transition"
            >
              <LogOut className="w-5 h-5" />
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
