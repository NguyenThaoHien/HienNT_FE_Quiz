import { QuizCard } from '@/features/quiz/components/QuizCard';
import type { Quiz } from '@/types';

// Mock Data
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
];

export function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-custom">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Welcome to <span className="highlight">Quiz App</span>
              </h1>

              <p className="hero-description">
                The leading online quiz platform. Challenge yourself with
                thousands of diverse questions and track your progress today.
              </p>

              <div className="hero-cta">
                <a href="/quizzes" className="btn btn-primary btn-lg">
                  Take a Quiz
                </a>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <img
                src="/assets/img/background_Login.jpg"
                alt="Quiz illustration"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quizzes Section */}
      <section className="quiz-section">
        <div className="container-custom">
          <div className="quiz-header">
            <h2 className="quiz-title">QUIZZES</h2>
          </div>

          <div className="quiz-grid">
            {mockQuizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
