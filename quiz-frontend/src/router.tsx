import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';

// Eager loaded components (for better UX on critical paths)
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ContactPage } from '@/pages/ContactPage';

// Lazy loaded components (for code splitting)
const QuizzesPage = lazy(() => import('@/pages/QuizzesPage').then(m => ({ default: m.QuizzesPage })));
const QuizDetailPage = lazy(() => import('@/pages/QuizDetailPage').then(m => ({ default: m.QuizDetailPage })));
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const QuizManagement = lazy(() => import('@/pages/admin/QuizManagement').then(m => ({ default: m.QuizManagement })));
const QuestionManagement = lazy(() => import('@/pages/admin/QuestionManagement').then(m => ({ default: m.QuestionManagement })));
const UserManagement = lazy(() => import('@/pages/admin/UserManagement').then(m => ({ default: m.UserManagement })));
const RoleManagement = lazy(() => import('@/pages/admin/RoleManagement').then(m => ({ default: m.RoleManagement })));

// Loading component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: 'quizzes',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <QuizzesPage />
          </Suspense>
        ),
      },
      {
        path: 'quizzes/:id',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <QuizDetailPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" replace />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <AdminDashboard />
          </Suspense>
        ),
      },
      {
        path: 'quizzes',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <QuizManagement />
          </Suspense>
        ),
      },
      {
        path: 'questions',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <QuestionManagement />
          </Suspense>
        ),
      },
      {
        path: 'users',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <UserManagement />
          </Suspense>
        ),
      },
      {
        path: 'roles',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <RoleManagement />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-700 mb-4">404</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">Page not found</p>
          <a href="/" className="btn btn-primary">
            Go Home
          </a>
        </div>
      </div>
    ),
  },
]);
