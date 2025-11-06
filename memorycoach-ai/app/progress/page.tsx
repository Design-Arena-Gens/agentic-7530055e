'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Brain, Zap } from 'lucide-react';

export default function Progress() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const mockData = [
    { date: 'Mon', accuracy: 65, reactionTime: 3.2, score: 70 },
    { date: 'Tue', accuracy: 68, reactionTime: 3.0, score: 73 },
    { date: 'Wed', accuracy: 72, reactionTime: 2.8, score: 77 },
    { date: 'Thu', accuracy: 75, reactionTime: 2.6, score: 80 },
    { date: 'Fri', accuracy: 78, reactionTime: 2.4, score: 83 },
    { date: 'Sat', accuracy: 80, reactionTime: 2.2, score: 85 },
    { date: 'Sun', accuracy: 82, reactionTime: 2.1, score: 88 },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Your Progress</h1>
          <p className="text-gray-600">Track your improvement over time</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <span className="font-semibold text-lg">Weekly Improvement</span>
            </div>
            <p className="text-4xl font-bold text-green-600">+26%</p>
            <p className="text-gray-600 mt-2">From last week</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-4">
              <Brain className="w-8 h-8 text-purple-600" />
              <span className="font-semibold text-lg">Avg Accuracy</span>
            </div>
            <p className="text-4xl font-bold text-purple-600">74%</p>
            <p className="text-gray-600 mt-2">This week</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-8 h-8 text-yellow-600" />
              <span className="font-semibold text-lg">Avg Reaction Time</span>
            </div>
            <p className="text-4xl font-bold text-yellow-600">2.6s</p>
            <p className="text-gray-600 mt-2">Getting faster!</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold mb-6">Accuracy Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="accuracy" stroke="#9333ea" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <h2 className="text-2xl font-bold mb-6">Memory Score Progress</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6">AI Insights</h2>
          <div className="space-y-4">
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="font-semibold mb-2">🎯 Strong Performance</p>
              <p className="text-gray-700">Your pattern recognition skills have improved by 35% this week!</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="font-semibold mb-2">📈 Area for Growth</p>
              <p className="text-gray-700">Focus on number recall exercises to boost your overall score.</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="font-semibold mb-2">🔥 Keep it Up!</p>
              <p className="text-gray-700">You're on a 7-day streak! Consistency is key to memory improvement.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
