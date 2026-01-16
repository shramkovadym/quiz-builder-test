'use client';

import React from 'react';
import { useForm, useFieldArray, Control } from 'react-hook-form';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// types
type FormValues = {
  title: string;
  questions: {
    text: string;
    type: 'boolean' | 'input' | 'checkbox';
    options: { text: string; isCorrect: boolean }[];
  }[];
};

export default function CreateQuizPage() {
  const router = useRouter();
  const { register, control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      title: '',
      questions: [{ text: '', type: 'input', options: [] }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'questions',
  });

  const onSubmit = async (data: FormValues) => {
    try {
      // filter data
      const formattedData = {
        ...data,
        questions: data.questions.map((q) => ({
          ...q,
          options: q.type === 'checkbox' ? q.options : [],
        })),
      };

      await axios.post('http://localhost:3001/quizzes', formattedData);
      router.push('/quizzes'); // redirect
    } catch (error) {
      alert('Error creating quiz. Check console.');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Create New Quiz</h1>
          <Link
            href="/quizzes"
            className="text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <ArrowLeft size={18} /> Back
          </Link>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Quiz Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quiz Title
            </label>
            <input
              {...register('title', { required: true })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Ex: Geography Quiz"
            />
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {fields.map((field, index) => (
              <QuestionItem
                key={field.id}
                index={index}
                control={control}
                register={register}
                remove={remove}
                watch={watch}
              />
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => append({ text: '', type: 'input', options: [] })}
              className="flex items-center gap-2 px-4 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition"
            >
              <Plus size={18} /> Add Question
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition ml-auto"
            >
              <Save size={18} /> Save Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// one question component
function QuestionItem({ index, control, register, remove, watch }: any) {
  const type = watch(`questions.${index}.type`);

  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="flex justify-between items-center px-4 py-3 bg-gray-50 border-b border-gray-100">
        <span className="font-semibold text-gray-700 text-sm">
          Question #{index + 1}
        </span>
        <button
          type="button"
          onClick={() => remove(index)}
          className="text-gray-400 hover:text-red-600 flex items-center gap-1 text-xs uppercase font-bold transition-colors"
          title="Remove question"
        >
          <Trash2 size={16} /> Delete
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">
              Question Text
            </label>
            <input
              {...register(`questions.${index}.text`, { required: true })}
              placeholder="e.g., What is the capital of France?"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">
              Answer Type
            </label>
            <select
              {...register(`questions.${index}.type`)}
              className="w-full p-2 border border-gray-300 rounded-md bg-white cursor-pointer hover:border-blue-400 transition-colors"
            >
              <option value="input">Text Answer</option>
              <option value="boolean">True / False</option>
              <option value="checkbox">Multiple Choice</option>
            </select>
          </div>
        </div>

        {type === 'input' && (
          <div className="bg-gray-50 p-3 rounded border border-dashed border-gray-300">
            <p className="text-xs text-gray-400 mb-1">Student view:</p>
            <input
              disabled
              className="w-full p-2 bg-white border border-gray-200 rounded text-sm text-gray-400 cursor-not-allowed"
              placeholder="Type your answer here..."
            />
          </div>
        )}

        {type === 'boolean' && (
          <div className="bg-gray-50 p-3 rounded border border-dashed border-gray-300">
            <p className="text-xs text-gray-400 mb-2">Student view:</p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 border rounded text-gray-400 text-sm">
                <div className="w-3 h-3 border rounded-full border-gray-300"></div>{' '}
                True
              </div>
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 border rounded text-gray-400 text-sm">
                <div className="w-3 h-3 border rounded-full border-gray-300"></div>{' '}
                False
              </div>
            </div>
          </div>
        )}
        {type === 'checkbox' && (
          <div className="bg-blue-50/50 p-4 rounded-md border border-blue-100">
            <OptionsList
              nestIndex={index}
              control={control}
              register={register}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function OptionsList({ nestIndex, control, register }: any) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${nestIndex}.options`,
  });

  return (
    <div className="pl-4 border-l-2 border-blue-300 mt-2 space-y-2">
      <p className="text-sm font-semibold text-gray-600">Answer Options:</p>
      {fields.map((item, k) => (
        <div key={item.id} className="flex gap-2 items-center">
          <input
            type="checkbox"
            {...register(`questions.${nestIndex}.options.${k}.isCorrect`)}
            className="w-4 h-4"
          />
          <input
            {...register(`questions.${nestIndex}.options.${k}.text`, {
              required: true,
            })}
            placeholder={`Option ${k + 1}`}
            className="flex-1 p-1 border border-gray-300 rounded text-sm"
          />
          <button
            type="button"
            onClick={() => remove(k)}
            className="text-red-400 hover:text-red-600 p-1 flex items-center justify-center"
            title="Remove option"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => append({ text: '', isCorrect: false })}
        className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-1"
      >
        <Plus size={12} /> Add Option
      </button>
    </div>
  );
}
