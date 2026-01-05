import { Outlet } from 'react-router-dom';
import { Header } from '@/components/common/Header';

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <div className="pt-16">
        <Outlet />
      </div>
    </div>
  );
}
