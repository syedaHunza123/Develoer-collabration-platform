import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Code2,
  MessageSquare,
  FolderGit2,
  KanbanSquare,
  Search,
  Bell,
  Shield,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Zap,
  User,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import Landing from '@/pages/Landing';
import Auth from '@/pages/Auth';
import Dashboard from '@/pages/Dashboard';
import CodingRooms from '@/pages/CodingRooms';
import CodeEditorPage from '@/pages/CodeEditorPage';
import Chat from '@/pages/Chat';
import Projects from '@/pages/Projects';
import TaskBoard from '@/pages/TaskBoard';
import Profile from '@/pages/Profile';
import Admin from '@/pages/Admin';
import SearchPage from '@/pages/SearchPage';
import Notifications from '@/pages/Notifications';

function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, sidebarOpen, toggleSidebar, notifications } = useStore();
  const location = useLocation();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/rooms', icon: Code2, label: 'Coding Rooms' },
    { path: '/chat', icon: MessageSquare, label: 'Messages' },
    { path: '/projects', icon: FolderGit2, label: 'Projects' },
    { path: '/tasks', icon: KanbanSquare, label: 'Task Board' },
    { path: '/search', icon: Search, label: 'Discover' },
    { path: '/notifications', icon: Bell, label: 'Notifications', badge: unreadCount },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  if (currentUser?.role === 'admin') {
    navItems.push({ path: '/admin', icon: Shield, label: 'Admin' });
  }

  return (
    <div className="flex h-screen bg-bg-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-shrink-0 bg-bg-secondary border-r border-border-default flex flex-col"
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-border-default">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-blue/20 flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-accent-blue" />
            </div>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-lg tracking-tight"
              >
                Dev<span className="text-accent-blue">Collab</span>
              </motion.span>
            )}
          </Link>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-accent-blue/10 text-accent-blue'
                    : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
                {item.badge && item.badge > 0 && (
                  <span className={`absolute ${sidebarOpen ? 'right-3' : 'right-1 top-1'} w-5 h-5 bg-accent-red rounded-full text-xs flex items-center justify-center text-white font-bold`}>
                    {item.badge}
                  </span>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-bg-elevated text-text-primary text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 border border-border-default">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-3 border-t border-border-default">
          <div className={`flex items-center gap-3 ${sidebarOpen ? 'px-2' : 'justify-center'}`}>
            <img
              src={currentUser?.avatar}
              alt={currentUser?.name}
              className="w-9 h-9 rounded-full border-2 border-border-default"
            />
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser?.name}</p>
                <p className="text-xs text-text-muted truncate">{currentUser?.email}</p>
              </div>
            )}
            {sidebarOpen && (
              <button
                onClick={logout}
                className="p-1.5 rounded-md hover:bg-bg-tertiary text-text-muted hover:text-accent-red transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-bg-secondary/80 backdrop-blur-md border-b border-border-default flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-bg-tertiary text-text-secondary transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2 text-text-muted text-sm">
              {location.pathname.split('/').filter(Boolean).map((segment, i, arr) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="w-4 h-4" />}
                  <span className={i === arr.length - 1 ? 'text-text-primary capitalize' : 'capitalize'}>
                    {segment}
                  </span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-tertiary border border-border-default">
              <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse-dot" />
              <span className="text-xs text-text-secondary">{currentUser?.status}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/auth" replace />;
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <ProtectedRoute>{children}</ProtectedRoute>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/rooms" element={<AppLayout><CodingRooms /></AppLayout>} />
        <Route path="/rooms/:roomId" element={<AppLayout><CodeEditorPage /></AppLayout>} />
        <Route path="/chat" element={<AppLayout><Chat /></AppLayout>} />
        <Route path="/projects" element={<AppLayout><Projects /></AppLayout>} />
        <Route path="/tasks" element={<AppLayout><TaskBoard /></AppLayout>} />
        <Route path="/profile" element={<AppLayout><Profile /></AppLayout>} />
        <Route path="/admin" element={<AppLayout><Admin /></AppLayout>} />
        <Route path="/search" element={<AppLayout><SearchPage /></AppLayout>} />
        <Route path="/notifications" element={<AppLayout><Notifications /></AppLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
