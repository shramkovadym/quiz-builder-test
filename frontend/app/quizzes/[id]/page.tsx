'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Quiz, Question } from '@/src/types';

export default function QuizDetailPage() {
  const params = useParams();
  const quizId = params.id;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!quizId) return;

      try {
        const res = await axios.get(`http://localhost:3001/quizzes/${quizId}`);
        setQuiz(res.data);
      } catch (err) {
        console.error(err);
        setError('Quiz not found or server error.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [quizId]);

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <Loader2 className="animate-spin" />
      </div>
    );
  if (error || !quiz)
    return (
      <div className="text-center mt-20 text-red-500">
        {error || 'Quiz not found'}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/quizzes"
          className="text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-6 inline-block"
        >
          <ArrowLeft size={18} /> Back to List
        </Link>

        <div className="bg-white shadow-lg rounded-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {quiz.title}
          </h1>

          <div className="space-y-6">
            {quiz.questions.map((question: Question, index: number) => (
              <div
                key={question.id}
                className="border border-gray-200 rounded-lg p-6 bg-gray-50"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {index + 1}. {question.text}
                </h3>

                {/* Multiple answers */}
                <div className="space-y-3 pl-4">
                  {question.type === 'input' && (
                    <input
                      disabled
                      placeholder="Text answer..."
                      className="w-full p-3 border border-gray-300 rounded bg-gray-100 cursor-not-allowed"
                    />
                  )}

                  {question.type === 'boolean' && (
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 p-3 border rounded bg-white cursor-not-allowed opacity-70">
                        <input
                          type="radio"
                          disabled
                          checked={false}
                          className="w-5 h-5"
                        />{' '}
                        True
                      </label>
                      <label className="flex items-center gap-2 p-3 border rounded bg-white cursor-not-allowed opacity-70">
                        <input
                          type="radio"
                          disabled
                          checked={false}
                          className="w-5 h-5"
                        />{' '}
                        False
                      </label>
                    </div>
                  )}

                  {question.type === 'checkbox' && question.options && (
                    <div className="grid gap-2">
                      {question.options.map((option) => (
                        <div
                          key={option.id}
                          className={`flex items-center gap-3 p-3 border rounded ${
                            option.isCorrect
                              ? 'bg-green-50 border-green-200'
                              : 'bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled
                            checked={option.isCorrect}
                            className="w-5 h-5 text-blue-600"
                          />
                          <span
                            className={
                              option.isCorrect
                                ? 'font-medium text-green-800 flex items-center gap-2'
                                : 'text-gray-700'
                            }
                          >
                            {option.text}
                            {option.isCorrect && (
                              <CheckCircle2
                                size={16}
                                className="text-green-600"
                              />
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
