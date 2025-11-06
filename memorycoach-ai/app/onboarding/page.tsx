'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const { updateUser } = useAuth();
  const router = useRouter();

  const handleComplete = () => {
    updateUser({
      age: parseInt(age),
      goal,
      preferredLanguage: language
    });
    router.push('/assessment');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 mx-1 rounded ${
                  s <= step ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-gray-600">Step {step} of 3</p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">How old are you?</h2>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 text-center text-xl"
              placeholder="25"
            />
            <button
              onClick={() => setStep(2)}
              disabled={!age}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">What's your goal?</h2>
            <div className="space-y-3">
              {['Prepare for exams', 'Improve focus at work', 'Stay mentally sharp', 'General memory improvement'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`w-full p-4 rounded-lg border-2 transition ${
                    goal === g
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(3)}
              disabled={!goal}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Preferred Language</h2>
            <div className="space-y-3">
              <button
                onClick={() => setLanguage('en')}
                className={`w-full p-4 rounded-lg border-2 transition ${
                  language === 'en'
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`w-full p-4 rounded-lg border-2 transition ${
                  language === 'hi'
                    ? 'border-purple-600 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                हिंदी (Hindi)
              </button>
            </div>
            <button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold"
            >
              Complete Setup
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
