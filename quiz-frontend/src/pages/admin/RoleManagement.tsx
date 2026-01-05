import { useState } from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  createdAt: string;
}

export function RoleManagement() {
  const [roles] = useState<Role[]>([
    {
      id: '1',
      name: 'ADMIN',
      description: 'Full system access',
      permissions: ['all'],
      userCount: 5,
      createdAt: '2026-01-01',
    },
    {
      id: '2',
      name: 'USER',
      description: 'Standard user access',
      permissions: ['take_quiz', 'view_results'],
      userCount: 150,
      createdAt: '2026-01-01',
    },
    {
      id: '3',
      name: 'MODERATOR',
      description: 'Can moderate quizzes and users',
      permissions: ['manage_quizzes', 'manage_questions'],
      userCount: 10,
      createdAt: '2026-01-01',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <AdminSidebar />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Role Management</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage user roles and permissions</p>
          </div>

          {/* Search and Filter */}
          <div className="card p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
              </div>
              <button className="btn btn-primary">Add Role</button>
            </div>
          </div>

          {/* Roles Table */}
          <div className="card p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Role Name</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Description</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Users</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Permissions</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Created</th>
                    <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRoles.map((role) => (
                    <tr key={role.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="py-4 px-4 text-gray-900 dark:text-white font-medium">{role.name}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{role.description}</td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{role.userCount} users</td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {role.permissions.slice(0, 2).map((perm, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400"
                            >
                              {perm}
                            </span>
                          ))}
                          {role.permissions.length > 2 && (
                            <span className="px-2 py-1 text-xs text-gray-600 dark:text-gray-400">
                              +{role.permissions.length - 2} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{role.createdAt}</td>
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
