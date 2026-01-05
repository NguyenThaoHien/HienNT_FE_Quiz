import { useParams, Link } from 'react-router-dom';

export function QuizDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm">
          <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            Home
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link to="/quizzes" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
            Quizzes
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 dark:text-white">Quiz Details</span>
        </nav>

        {/* Quiz Header */}
        <div className="card p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
                  React
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                  EASY
                </span>
              </div>
              <h1 className="text-4xl font-bold mb-3">React 19 Fundamentals</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Master the basics of React 19 including hooks, components, and new features
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 py-6 border-y border-gray-200 dark:border-gray-800">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">15</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Questions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400">30</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Minutes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">100</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Points</div>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button className="btn btn-primary flex-1">
              Start Quiz
            </button>
            <button className="btn btn-outline">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">About This Quiz</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p>
              This comprehensive quiz covers the fundamental concepts of React 19, the latest version of the popular
              JavaScript library for building user interfaces.
            </p>
            <h3>What You'll Learn</h3>
            <ul>
              <li>React Components and Props</li>
              <li>Hooks (useState, useEffect, and new React 19 hooks)</li>
              <li>Event Handling and Forms</li>
              <li>Component Lifecycle</li>
              <li>React 19 Compiler Features</li>
            </ul>
          </div>
        </div>

        {/* Topics Covered */}
        <div className="card p-8">
          <h2 className="text-2xl font-semibold mb-4">Topics Covered</h2>
          <div className="flex flex-wrap gap-2">
            {['JSX', 'Components', 'Props', 'State', 'Hooks', 'Events', 'Forms', 'Lifecycle', 'Compiler', 'Actions'].map(
              (topic) => (
                <span
                  key={topic}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium"
                >
                  {topic}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
