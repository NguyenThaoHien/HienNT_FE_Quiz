export function AdminDashboard() {
  const stats = [
    { label: 'Total Quizzes', value: '127', icon: '📝', color: 'primary' },
    { label: 'Total Users', value: '1,234', icon: '👥', color: 'secondary' },
    { label: 'Active Sessions', value: '45', icon: '⚡', color: 'green' },
    { label: 'Questions', value: '2,156', icon: '❓', color: 'yellow' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">{stat.icon}</div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium bg-${stat.color}-100 text-${stat.color}-800 dark:bg-${stat.color}-900/30 dark:text-${stat.color}-400`}>
                +12%
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Quizzes</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                <div>
                  <h3 className="font-medium">React 19 Advanced Topics</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Created 2 hours ago</p>
                </div>
                <button className="btn btn-outline btn-sm">View</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Top Performers</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {i}
                  </div>
                  <div>
                    <h3 className="font-medium">User {i}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{95 - i}% avg score</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
