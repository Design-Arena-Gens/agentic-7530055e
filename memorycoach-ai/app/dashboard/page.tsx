'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Brain, Flame, Trophy, TrendingUp, Award, Crown } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            {t('welcome')}, {user.name}!
          </h1>
          <p className="text-gray-600">Ready to train your brain today?</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-orange-500" />
                <span className="font-semibold">{t('yourStreak')}</span>
              </div>
              <span className="text-3xl font-bold">{user.streak}</span>
            </div>
            <div className="text-sm text-gray-600">Keep it going!</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Brain className="w-6 h-6 text-purple-600" />
                <span className="font-semibold">{t('memoryScore')}</span>
              </div>
              <span className="text-3xl font-bold">{user.memoryIndexScore || 0}</span>
            </div>
            <div className="text-sm text-gray-600">Out of 100</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span className="font-semibold">XP</span>
              </div>
              <span className="text-3xl font-bold">{user.xp}</span>
            </div>
            <div className="text-sm text-gray-600">Level {Math.floor(user.xp / 100) + 1}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-2xl">
            <h2 className="text-2xl font-bold mb-4">{t('dailyGoal')}</h2>
            <p className="mb-6">Complete your 10-minute training session</p>
            <Link
              href="/training"
              className="inline-block bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              {t('startTraining')}
            </Link>
          </div>

          {!user.isPremium && (
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-white shadow-2xl">
              <div className="flex items-center space-x-2 mb-4">
                <Crown className="w-8 h-8" />
                <h2 className="text-2xl font-bold">{t('premium')}</h2>
              </div>
              <p className="mb-6">Unlock all features, advanced analytics, and more!</p>
              <button className="inline-block bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition">
                ₹199/month
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Your Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {user.badges.length === 0 ? (
              <p className="text-gray-600 col-span-full">Start training to earn badges!</p>
            ) : (
              user.badges.map((badge, i) => (
                <div key={i} className="bg-purple-50 rounded-lg p-4 text-center">
                  <Award className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                  <p className="font-semibold">{badge}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">Quick Stats</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-2" />
              <p className="text-3xl font-bold">0%</p>
              <p className="text-gray-600">This week's improvement</p>
            </div>
            <div className="text-center">
              <Brain className="w-12 h-12 text-purple-600 mx-auto mb-2" />
              <p className="text-3xl font-bold">0</p>
              <p className="text-gray-600">Sessions completed</p>
            </div>
            <div className="text-center">
              <Trophy className="w-12 h-12 text-yellow-600 mx-auto mb-2" />
              <p className="text-3xl font-bold">0</p>
              <p className="text-gray-600">Challenges won</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
