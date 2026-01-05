import { Link } from 'react-router-dom';
import type { Quiz } from '@/types';

interface QuizCardProps {
  quiz: Quiz;
}

export function QuizCard({ quiz }: QuizCardProps) {
  return (
    <article className="quiz-card">
      <img
        src={quiz.thumbnail || `/assets/img/quiz/quiz-${quiz.id}.png`}
        alt={quiz.title}
        className="quiz-card-image"
      />

      <div className="quiz-card-content">
        <div className="quiz-card-header">
          <h3 className="quiz-card-title">{quiz.title}</h3>
          <time className="quiz-duration">{quiz.duration}m</time>
        </div>

        <p className="quiz-card-description">{quiz.description}</p>

        <div className="quiz-card-footer">
          <Link
            to={`/quiz/${quiz.id}`}
            className="btn-card-footer btn-outline-card-footer btn-sm"
          >
            Start
          </Link>
        </div>
      </div>
    </article>
  );
}

