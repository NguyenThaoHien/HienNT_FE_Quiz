import { useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

interface Question {
  id: string;
  content: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER';
  quiz: string;
  points: number;
  createdAt: string;
}

export function QuestionManagement() {
  const [questions] = useState<Question[]>([
    {
      id: '1',
      content: 'What is React?',
      type: 'MULTIPLE_CHOICE',
      quiz: 'React Basics',
      points: 10,
      createdAt: '2026-01-01',
    },
    {
      id: '2',
      content: 'TypeScript is a superset of JavaScript',
      type: 'TRUE_FALSE',
      quiz: 'TypeScript Fundamentals',
      points: 5,
      createdAt: '2026-01-02',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch = question.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || question.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <AdminSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Question Management</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage quiz questions</p>
          </div>

          {/* Search and Filter */}
          <div className="card p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div className="flex gap-4">
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                >
                  <option value="all">All Types</option>
                  <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                  <option value="TRUE_FALSE">True/False</option>
                  <option value="SHORT_ANSWER">Short Answer</option>
                </select>
                <button className="btn btn-primary">Add Question</button>
              </div>
            </div>
          </div>

          {/* Questions Table */}
          <div className="card p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Content</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Type</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Quiz</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Points</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Created</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredQuestions.map((question) => (
                    <tr key={question.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="py-4 px-4 text-gray-900 dark:text-white">{question.content}</td>
                      <td className="py-4 px-4">
                        <span className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400">
                          {question.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{question.quiz}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{question.points}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{question.createdAt}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <button className="text-blue-600 dark:text-blue-400 hover:underline">Edit</button>
                          <button className="text-red-600 dark:text-red-400 hover:underline">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
