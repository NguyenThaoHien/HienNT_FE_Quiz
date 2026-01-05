import { QuizCard } from '@/features/quiz/components/QuizCard';
import type { Quiz } from '@/types';
import { useState } from 'react';

// Mock Data - Same as HomePage
const mockQuizzes: Quiz[] = [
  {
    id: '1',
    title: 'React 19 Fundamentals',
    description: 'Master the basics of React 19 including hooks, components, and new features',
    thumbnail: '',
    difficulty: 'EASY',
    category: 'React',
    duration: 30,
    questionCount: 15,
    createdBy: 'Admin',
    createdAt: '2026-01-01',
    updatedAt: '2026-01-01',
  },
  {
    id: '2',
    title: 'TypeScript Advanced Patterns',
    description: 'Deep dive into advanced TypeScript features and design patterns',
    thumbnail: '',
    difficulty: 'HARD',
    category: 'TypeScript',
    duration: 45,
    questionCount: 20,
    createdBy: 'Admin',
    createdAt: '2026-01-02',
    updatedAt: '2026-01-02',
  },
  {
    id: '3',
    title: 'REST API Best Practices',
    description: 'Learn how to design and build RESTful APIs with Spring Boot',
    thumbnail: '',
    difficulty: 'MEDIUM',
    category: 'Backend',
    duration: 40,
    questionCount: 18,
    createdBy: 'Admin',
    createdAt: '2026-01-03',
    updatedAt: '2026-01-03',
  },
  {
    id: '4',
    title: 'Database Design & SQL',
    description: 'Master database design principles and advanced SQL queries',
    thumbnail: '',
    difficulty: 'MEDIUM',
    category: 'Database',
    duration: 35,
    questionCount: 16,
    createdBy: 'Admin',
    createdAt: '2026-01-04',
    updatedAt: '2026-01-04',
  },
  {
    id: '5',
    title: 'JavaScript ES2024',
    description: 'Explore the latest JavaScript features and best practices',
    thumbnail: '',
    difficulty: 'EASY',
    category: 'JavaScript',
    duration: 25,
    questionCount: 12,
    createdBy: 'Admin',
    createdAt: '2026-01-05',
    updatedAt: '2026-01-05',
  },
  {
    id: '6',
    title: 'Docker & Kubernetes',
    description: 'Containerization and orchestration fundamentals',
    thumbnail: '',
    difficulty: 'HARD',
    category: 'DevOps',
    duration: 50,
    questionCount: 22,
    createdBy: 'Admin',
    createdAt: '2026-01-06',
    updatedAt: '2026-01-06',
  },
];

const categories = ['All', 'React', 'TypeScript', 'Backend', 'Database', 'JavaScript', 'DevOps'];
const difficulties = ['All', 'EASY', 'MEDIUM', 'HARD'];

export function QuizzesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredQuizzes = mockQuizzes.filter((quiz) => {
    const matchesCategory = selectedCategory === 'All' || quiz.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || quiz.difficulty === selectedDifficulty;
    const matchesSearch = 
      quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Explore Quizzes</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose from our collection of {mockQuizzes.length} interactive quizzes
          </p>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-3">
              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search quizzes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-medium mb-2">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="input"
              >
                {difficulties.map((diff) => (
                  <option key={diff} value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium mb-2">Sort By</label>
              <select className="input">
                <option>Newest First</option>
                <option>Most Popular</option>
                <option>Difficulty: Easy to Hard</option>
                <option>Duration: Short to Long</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold">{filteredQuizzes.length}</span> quizzes
          </p>
          {(selectedCategory !== 'All' || selectedDifficulty !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedDifficulty('All');
                setSearchQuery('');
              }}
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Quiz Grid */}
        {filteredQuizzes.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">No quizzes found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedDifficulty('All');
                setSearchQuery('');
              }}
              className="btn btn-primary"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
