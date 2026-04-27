import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  MessageSquare,
  FolderGit2,
  KanbanSquare,
  TrendingUp,
  Clock,
  Users,
  Star,
  GitFork,
  ArrowRight,
  Activity,
  Terminal,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

const quickActions = [
  { icon: Code2, label: 'New Room', path: '/rooms', color: 'bg-accent-blue/10 text-accent-blue' },
  { icon: FolderGit2, label: 'New Project', path: '/projects', color: 'bg-accent-green/10 text-accent-green' },
  { icon: KanbanSquare, label: 'New Task', path: '/tasks', color: 'bg-accent-purple/10 text-accent-purple' },
  { icon: MessageSquare, label: 'Messages', path: '/chat', color: 'bg-accent-orange/10 text-accent-orange' },
];

export default function Dashboard() {
  const { currentUser, rooms, projects, tasks, messages, users, notifications } = useStore();

  const myRooms = rooms.filter((r) => r.members.includes(currentUser?.id || ''));
  const myTasks = tasks.filter((t) => t.assigneeId === currentUser?.id);
  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const recentMessages = messages.slice(-5).reverse();

  const stats = [
    { label: 'Active Rooms', value: myRooms.length, icon: Code2, color: 'text-accent-blue' },
    { label: 'My Tasks', value: myTasks.length, icon: KanbanSquare, color: 'text-accent-purple' },
    { label: 'Projects', value: projects.filter((p) => p.ownerId === currentUser?.id).length, icon: FolderGit2, color: 'text-accent-green' },
    { label: 'Team Members', value: users.length, icon: Users, color: 'text-accent-orange' },
  ];

  useEffect(() => {
    document.title = 'Dashboard | DevCollab';
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Welcome back, {currentUser?.name.split(' ')[0]}!</h1>
        <p className="text-text-secondary">Here's what's happening in your workspace today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-xl bg-bg-secondary border border-border-default"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <TrendingUp className="w-4 h-4 text-accent-green" />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-sm text-text-secondary">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-bg-secondary border border-border-default hover:border-accent-blue/50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </Link>
            ))}
          </div>

          {/* Recent Rooms */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-default">
              <h2 className="font-semibold flex items-center gap-2">
                <Code2 className="w-5 h-5 text-accent-blue" />
                Recent Coding Rooms
              </h2>
              <Link to="/rooms" className="text-sm text-accent-blue hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-border-default">
              {myRooms.slice(0, 4).map((room) => (
                <Link
                  key={room.id}
                  to={`/rooms/${room.id}`}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-bg-tertiary/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                    <Terminal className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{room.name}</h3>
                    <p className="text-sm text-text-secondary truncate">{room.description}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {room.members.length}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {formatDistanceToNow(new Date(room.lastActive), { addSuffix: true })}
                    </span>
                  </div>
                </Link>
              ))}
              {myRooms.length === 0 && (
                <div className="px-5 py-8 text-center text-text-secondary">
                  No rooms yet. <Link to="/rooms" className="text-accent-blue hover:underline">Create one</Link>
                </div>
              )}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-default">
              <h2 className="font-semibold flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-accent-green" />
                Trending Projects
              </h2>
              <Link to="/projects" className="text-sm text-accent-blue hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-border-default">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  to="/projects"
                  className="flex items-center gap-4 px-5 py-4 hover:bg-bg-tertiary/50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium">{project.name}</h3>
                    <p className="text-sm text-text-secondary truncate">{project.description}</p>
                    <div className="flex gap-2 mt-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {project.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {project.forks}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Activity Feed */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="px-5 py-4 border-b border-border-default">
              <h2 className="font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-accent-purple" />
                Recent Activity
              </h2>
            </div>
            <div className="p-4 space-y-3">
              {recentMessages.map((msg) => {
                const user = users.find((u) => u.id === msg.userId);
                return (
                  <div key={msg.id} className="flex gap-3">
                    <img src={user?.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{user?.name}</span>{' '}
                        <span className="text-text-secondary">messaged in</span>{' '}
                        <span className="text-accent-blue">
                          {rooms.find((r) => r.id === msg.roomId)?.name}
                        </span>
                      </p>
                      <p className="text-xs text-text-muted mt-0.5">
                        {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* My Tasks */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="px-5 py-4 border-b border-border-default">
              <h2 className="font-semibold flex items-center gap-2">
                <KanbanSquare className="w-5 h-5 text-accent-orange" />
                My Tasks
              </h2>
            </div>
            <div className="p-4 space-y-2">
              {myTasks.slice(0, 5).map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-bg-primary border border-border-default"
                >
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      task.priority === 'high'
                        ? 'bg-accent-red'
                        : task.priority === 'medium'
                        ? 'bg-accent-yellow'
                        : 'bg-accent-green'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.title}</p>
                    <p className="text-xs text-text-muted">{task.status.replace('_', ' ')}</p>
                  </div>
                </div>
              ))}
              {myTasks.length === 0 && (
                <p className="text-sm text-text-secondary text-center py-4">No tasks assigned</p>
              )}
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-default">
              <h2 className="font-semibold flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-accent-cyan" />
                Notifications
                {unreadNotifications > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-accent-red text-white text-xs font-bold">
                    {unreadNotifications}
                  </span>
                )}
              </h2>
            </div>
            <div className="p-4 space-y-2">
              {notifications.slice(0, 4).map((n) => (
                <div
                  key={n.id}
                  className={`p-3 rounded-lg text-sm ${
                    n.read ? 'bg-bg-primary/50 text-text-secondary' : 'bg-accent-blue/5 border border-accent-blue/20'
                  }`}
                >
                  <p className="font-medium">{n.title}</p>
                  <p className="text-xs text-text-muted mt-0.5">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
