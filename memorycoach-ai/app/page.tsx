'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Brain, Zap, TrendingUp, Award } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  if (user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Brain className="w-20 h-20 text-purple-600" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Train Your Brain in <br />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              10 Minutes a Day 🧠
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Boost memory, focus & recall with AI-powered personalized training
          </p>

          <div className="flex justify-center gap-4 mb-16">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition transform hover:scale-105"
            >
              Start Free Trial
            </Link>
            <Link
              href="/login"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg border-2 border-purple-600 hover:bg-purple-50 transition"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <Zap className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">AI-Powered Training</h3>
            <p className="text-gray-600">
              Adaptive difficulty that evolves with your performance
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <TrendingUp className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Track Progress</h3>
            <p className="text-gray-600">
              Detailed analytics and insights on your memory improvement
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <Award className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Gamification</h3>
            <p className="text-gray-600">
              Earn XP, badges, and compete on leaderboards
            </p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-8">Perfect for Everyone</h2>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <p className="font-semibold">📚 Students</p>
              <p className="text-sm text-gray-600">Ace your exams</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <p className="font-semibold">💼 Professionals</p>
              <p className="text-sm text-gray-600">Boost productivity</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <p className="font-semibold">👴 Seniors</p>
              <p className="text-sm text-gray-600">Stay mentally sharp</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
