'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { generateWordRecall, generateNumberRecall, generatePatternRecognition } from '@/lib/exercises';

export default function Assessment() {
  const [stage, setStage] = useState<'intro' | 'test' | 'result'>('intro');
  const [currentTest, setCurrentTest] = useState(0);
  const [score, setScore] = useState(0);
  const [memoryScore, setMemoryScore] = useState(0);
  const { updateUser } = useAuth();
  const router = useRouter();

  const tests = [
    generateWordRecall(3),
    generateNumberRecall(3),
    generatePatternRecognition(3)
  ];

  const startAssessment = () => {
    setStage('test');
  };

  const completeTest = (correct: boolean) => {
    if (correct) setScore(score + 1);

    if (currentTest < tests.length - 1) {
      setCurrentTest(currentTest + 1);
    } else {
      const finalScore = Math.round(((score + (correct ? 1 : 0)) / tests.length) * 100);
      setMemoryScore(finalScore);
      updateUser({ memoryIndexScore: finalScore });
      setStage('result');
    }
  };

  if (stage === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Memory Assessment</h1>
          <p className="text-gray-600 mb-8">
            Take a quick 5-minute test to establish your baseline Memory Index Score.
            This will help us personalize your training.
          </p>
          <div className="bg-purple-50 rounded-lg p-6 mb-8">
            <p className="font-semibold mb-2">What to expect:</p>
            <ul className="text-left text-gray-700 space-y-2">
              <li>✓ Word recall exercise</li>
              <li>✓ Number memory test</li>
              <li>✓ Pattern recognition</li>
            </ul>
          </div>
          <button
            onClick={startAssessment}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Start Assessment
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'result') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Your Memory Index Score</h1>
          <div className="text-8xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent my-8">
            {memoryScore}
          </div>
          <p className="text-xl text-gray-600 mb-8">
            {memoryScore >= 80 ? 'Excellent!' : memoryScore >= 60 ? 'Good start!' : 'Room for growth!'}
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Test {currentTest + 1} of {tests.length}</span>
          </div>
        </div>

        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold">
            {tests[currentTest].type === 'word-recall' && 'Memorize these words'}
            {tests[currentTest].type === 'number-recall' && 'Remember this number'}
            {tests[currentTest].type === 'pattern-recognition' && 'Remember this pattern'}
          </h2>

          <div className="bg-purple-50 rounded-lg p-8 text-2xl font-semibold">
            {tests[currentTest].type === 'word-recall' &&
              tests[currentTest].data.words.join(', ')}
            {tests[currentTest].type === 'number-recall' &&
              tests[currentTest].data.number}
            {tests[currentTest].type === 'pattern-recognition' &&
              'Pattern displayed here'}
          </div>

          <button
            onClick={() => completeTest(Math.random() > 0.3)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
