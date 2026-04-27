import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Search,
  Ban,
  Activity,
  TrendingUp,
  FolderGit2,
  Code2,
  MessageSquare,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

export default function Admin() {
  const { users, rooms, projects, tasks, messages, banUser } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'analytics'>('users');

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'text-accent-blue', bg: 'bg-accent-blue/10' },
    { label: 'Coding Rooms', value: rooms.length, icon: Code2, color: 'text-accent-purple', bg: 'bg-accent-purple/10' },
    { label: 'Projects', value: projects.length, icon: FolderGit2, color: 'text-accent-green', bg: 'bg-accent-green/10' },
    { label: 'Messages', value: messages.length, icon: MessageSquare, color: 'text-accent-orange', bg: 'bg-accent-orange/10' },
    { label: 'Tasks', value: tasks.length, icon: CheckCircle, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10' },
    { label: 'Active Now', value: users.filter((u) => u.status === 'online').length, icon: Activity, color: 'text-accent-red', bg: 'bg-accent-red/10' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
          <Shield className="w-6 h-6 text-accent-red" />
          Admin Dashboard
        </h1>
        <p className="text-text-secondary">Manage users, monitor platform activity, and view analytics</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'users'
              ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
              : 'bg-bg-secondary border border-border-default text-text-secondary hover:text-text-primary'
          }`}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'analytics'
              ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
              : 'bg-bg-secondary border border-border-default text-text-secondary hover:text-text-primary'
          }`}
        >
          Platform Analytics
        </button>
      </div>

      {activeTab === 'users' ? (
        <>
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users by name or email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-secondary border border-border-default focus:border-accent-blue outline-none text-sm"
            />
          </div>

          {/* Users Table */}
          <div className="rounded-xl bg-bg-secondary border border-border-default overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-default">
                    <th className="text-left px-5 py-3 text-sm font-medium text-text-muted">User</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-text-muted">Role</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-text-muted">Status</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-text-muted">Joined</th>
                    <th className="text-left px-5 py-3 text-sm font-medium text-text-muted">Projects</th>
                    <th className="text-right px-5 py-3 text-sm font-medium text-text-muted">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-default">
                  {filteredUsers.map((user) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-bg-tertiary/30 transition-colors"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={user.avatar} alt="" className="w-9 h-9 rounded-full" />
                          <div>
                            <p className="font-medium text-sm">{user.name}</p>
                            <p className="text-xs text-text-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full font-medium ${
                            user.role === 'admin'
                              ? 'bg-accent-red/10 text-accent-red'
                              : user.role === 'team_admin'
                              ? 'bg-accent-purple/10 text-accent-purple'
                              : 'bg-bg-tertiary text-text-secondary'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1.5 text-sm">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              user.status === 'online'
                                ? 'bg-accent-green'
                                : user.status === 'away'
                                ? 'bg-accent-yellow'
                                : 'bg-text-muted'
                            }`}
                          />
                          {user.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-text-secondary">
                        {formatDistanceToNow(new Date(user.joinedAt), { addSuffix: true })}
                      </td>
                      <td className="px-5 py-4 text-sm text-text-secondary">{user.projects}</td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to ban ${user.name}?`)) {
                              banUser(user.id);
                            }
                          }}
                          className="p-1.5 rounded-lg hover:bg-accent-red/10 text-text-muted hover:text-accent-red transition-colors"
                          title="Ban user"
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-text-secondary">
                <Users className="w-8 h-8 mx-auto mb-2 text-text-muted" />
                No users found
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* Analytics Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl bg-bg-secondary border border-border-default"
              >
                <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-text-secondary">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Activity Charts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-accent-blue" />
                User Growth
              </h3>
              <div className="h-48 flex items-end gap-2">
                {[30, 45, 35, 50, 40, 60, 55, 70, 65, 80, 75, users.length].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(val / 100) * 160}px` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="w-full bg-accent-blue/20 rounded-t-md relative group"
                    >
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-accent-blue rounded-t-md"
                        style={{ height: `${(val / 100) * 100}%` }}
                      />
                    </motion.div>
                    <span className="text-xs text-text-muted">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent-green" />
                Platform Health
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Server Uptime</span>
                    <span className="text-sm font-medium text-accent-green">99.9%</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-primary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '99.9%' }}
                      transition={{ duration: 1 }}
                      className="h-full bg-accent-green rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">API Response Time</span>
                    <span className="text-sm font-medium text-accent-blue">45ms</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-primary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-accent-blue rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">WebSocket Connections</span>
                    <span className="text-sm font-medium text-accent-purple">1,234</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-primary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '78%' }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="h-full bg-accent-purple rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Database Performance</span>
                    <span className="text-sm font-medium text-accent-orange">Good</span>
                  </div>
                  <div className="h-2 rounded-full bg-bg-primary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="h-full bg-accent-orange rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="mt-6 rounded-xl bg-bg-secondary border border-border-default p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-accent-yellow" />
              System Alerts
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent-green/5 border border-accent-green/20">
                <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">All systems operational</p>
                  <p className="text-xs text-text-muted">Last checked: 2 minutes ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-accent-blue/5 border border-accent-blue/20">
                <Activity className="w-5 h-5 text-accent-blue flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Weekly backup completed</p>
                  <p className="text-xs text-text-muted">Database backup: 2.4GB</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
