'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { generateDailyWorkout, calculateNewDifficulty } from '@/lib/exercises';
import { Exercise } from '@/lib/types';
import { Brain, CheckCircle } from 'lucide-react';

export default function Training() {
  const { user, updateUser } = useAuth();
  const router = useRouter();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [stage, setStage] = useState<'memorize' | 'recall' | 'feedback'>('memorize');
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const difficulty = Math.floor((user.memoryIndexScore || 50) / 10);
    setExercises(generateDailyWorkout(difficulty));
  }, [user, router]);

  useEffect(() => {
    if (stage === 'memorize' && exercises.length > 0) {
      const timeLimit = exercises[currentExercise]?.data.timeToMemorize || 20;
      setTimer(timeLimit);

      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setStage('recall');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [stage, currentExercise, exercises]);

  const handleSubmit = () => {
    const isCorrect = Math.random() > 0.3; // Simulate correctness
    if (isCorrect) setScore(score + 1);
    setStage('feedback');

    setTimeout(() => {
      if (currentExercise < exercises.length - 1) {
        setCurrentExercise(currentExercise + 1);
        setStage('memorize');
        setUserAnswer('');
      } else {
        completeSession();
      }
    }, 2000);
  };

  const completeSession = () => {
    const accuracy = score / exercises.length;
    const newXP = user!.xp + Math.round(accuracy * 50);
    const newStreak = user!.streak + 1;

    updateUser({
      xp: newXP,
      streak: newStreak
    });

    setSessionComplete(true);
  };

  if (!user || exercises.length === 0) return null;

  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100 flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Session Complete! 🎉</h1>
          <div className="mb-6">
            <p className="text-2xl mb-2">Score: {score}/{exercises.length}</p>
            <p className="text-xl text-gray-600">
              Accuracy: {Math.round((score / exercises.length) * 100)}%
            </p>
          </div>
          <button
            onClick={() => router.push('/dashboard')}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const exercise = exercises[currentExercise];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-purple-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Exercise {currentExercise + 1} of {exercises.length}</span>
            {stage === 'memorize' && (
              <span className="text-2xl font-bold text-purple-600">{timer}s</span>
            )}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentExercise + 1) / exercises.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {stage === 'memorize' && (
            <div className="text-center space-y-6">
              <Brain className="w-16 h-16 text-purple-600 mx-auto" />
              <h2 className="text-3xl font-bold">
                {exercise.type === 'word-recall' && 'Memorize These Words'}
                {exercise.type === 'number-recall' && 'Remember This Number'}
                {exercise.type === 'sequence-memory' && 'Remember This Sequence'}
                {exercise.type === 'pattern-recognition' && 'Study This Pattern'}
              </h2>

              <div className="bg-purple-50 rounded-xl p-8 text-2xl font-semibold min-h-[200px] flex items-center justify-center">
                {exercise.type === 'word-recall' && exercise.data.words.join(', ')}
                {exercise.type === 'number-recall' && exercise.data.number}
                {exercise.type === 'sequence-memory' && exercise.data.sequence.join(' → ')}
                {exercise.type === 'pattern-recognition' && 'Visual pattern displayed here'}
              </div>

              <p className="text-gray-600">Focus and remember! Time remaining: {timer}s</p>
            </div>
          )}

          {stage === 'recall' && (
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold">What do you remember?</h2>

              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 min-h-[150px] text-lg"
                placeholder="Type your answer here..."
              />

              <button
                onClick={handleSubmit}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition"
              >
                Submit Answer
              </button>
            </div>
          )}

          {stage === 'feedback' && (
            <div className="text-center space-y-6">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
              <h2 className="text-3xl font-bold">Great job!</h2>
              <p className="text-gray-600">Moving to next exercise...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
