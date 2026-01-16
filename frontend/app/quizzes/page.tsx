'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Plus, Trash2, FileText, Loader2 } from 'lucide-react';
import { Quiz } from '@/src/types';

export default function QuizList() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get('http://localhost:3001/quizzes');
      setQuizzes(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteQuiz = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    if (!confirm('Are you sure you want to delete this quiz?')) return;

    try {
      await axios.delete(`http://localhost:3001/quizzes/${id}`);
      setQuizzes(quizzes.filter((q) => q.id !== id));
    } catch (error) {
      alert('Error deleting');
    }
  };

  if (loading)
    return (
      <div className="flex justify-center mt-20">
        <Loader2 className="animate-spin" />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Quizzes</h1>
          <Link
            href="/create"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
          >
            <Plus size={20} /> Create New
          </Link>
        </div>

        {quizzes.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow">
            <p className="text-gray-500 text-lg">
              No quizzes found. Create your first one!
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {quizzes.map((quiz) => (
              <Link
                href={`/quizzes/${quiz.id}`}
                key={quiz.id}
                className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 group relative"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-1">
                      {quiz.title}
                    </h2>
                    <div className="flex items-center text-gray-500 text-sm gap-2">
                      <FileText size={16} />
                      <span>{quiz._count?.questions || 0} questions</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => deleteQuiz(e, quiz.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition z-10"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
