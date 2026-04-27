import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2,
  MessageSquare,
  Users,
  Zap,
  GitBranch,
  KanbanSquare,
  Shield,
  Globe,
  ArrowRight,
  Terminal,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'Real-Time Code Editor',
    description: 'Collaborate on code with live cursors, syntax highlighting, and simultaneous editing.',
  },
  {
    icon: MessageSquare,
    title: 'Team Communication',
    description: 'Built-in chat with file sharing, typing indicators, and presence awareness.',
  },
  {
    icon: Users,
    title: 'Developer Profiles',
    description: 'Showcase your skills, projects, and connect with other developers.',
  },
  {
    icon: GitBranch,
    title: 'Project Sharing',
    description: 'Share, star, fork, and comment on public projects from the community.',
  },
  {
    icon: KanbanSquare,
    title: 'Task Boards',
    description: 'Kanban-style boards to manage tasks, assign members, and track progress.',
  },
  {
    icon: Shield,
    title: 'Secure & Scalable',
    description: 'Enterprise-grade security with role-based access and encrypted connections.',
  },
];

const stats = [
  { value: '50K+', label: 'Developers' },
  { value: '12K+', label: 'Coding Rooms' },
  { value: '8M+', label: 'Lines of Code' },
  { value: '99.9%', label: 'Uptime' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-blue/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent-blue" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Dev<span className="text-accent-blue">Collab</span>
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Features</a>
            <a href="#stats" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Stats</a>
            <Link
              to="/auth"
              className="text-sm font-medium px-4 py-2 rounded-lg border border-border-default hover:bg-bg-tertiary transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/auth?mode=register"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Now with AI Code Assistant</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Code Together,{' '}
                <span className="gradient-text">Build Faster</span>
              </h1>
              <p className="text-lg text-text-secondary mb-8 max-w-lg leading-relaxed">
                The ultimate collaboration platform for developers. Real-time code editing, 
                team chat, project sharing, and task management — all in one place.
              </p>
              <div className="flex items-center gap-4">
                <Link
                  to="/auth?mode=register"
                  className="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors"
                >
                  Start Coding Free
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/auth"
                  className="px-6 py-3 rounded-lg border border-border-default font-medium hover:bg-bg-tertiary transition-colors"
                >
                  View Demo
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-10">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-xl overflow-hidden border border-border-default bg-bg-secondary shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 bg-bg-tertiary border-b border-border-default">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-accent-red" />
                    <div className="w-3 h-3 rounded-full bg-accent-yellow" />
                    <div className="w-3 h-3 rounded-full bg-accent-green" />
                  </div>
                  <span className="text-xs text-text-muted ml-2">App.tsx — DevCollab</span>
                </div>
                <div className="p-4 code-editor text-sm">
                  <div className="flex">
                    <div className="line-numbers pr-4 text-text-muted select-none">
                      {Array.from({ length: 14 }, (_, i) => i + 1).map((n) => (
                        <div key={n}>{n}</div>
                      ))}
                    </div>
                    <div className="flex-1">
                      <div><span className="syntax-keyword">import</span> <span className="syntax-type">React</span> <span className="syntax-keyword">from</span> <span className="syntax-string">'react'</span>;</div>
                      <div><span className="syntax-keyword">import</span> <span className="syntax-string">{'{ motion }'}</span> <span className="syntax-keyword">from</span> <span className="syntax-string">'framer-motion'</span>;</div>
                      <div className="text-text-muted">{'// Real-time collaboration component'}</div>
                      <div><span className="syntax-keyword">export const</span> <span className="syntax-function">CollaborativeEditor</span> = () ={'>'} {'{'}</div>
                      <div className="pl-4"><span className="syntax-keyword">const</span> [code, setCode] = <span className="syntax-function">useState</span>(<span className="syntax-string">''</span>);</div>
                      <div className="pl-4"><span className="syntax-keyword">const</span> {'{'} users, cursors {'}'} = <span className="syntax-function">useCollaboration</span>();</div>
                      <div className="pl-4 text-text-muted">{'// Sync code changes in real-time'}</div>
                      <div className="pl-4"><span className="syntax-keyword">return</span> (</div>
                      <div className="pl-8">{'<'}<span className="syntax-tag">div</span> <span className="syntax-attr">className</span>=<span className="syntax-string">"editor"</span>{'>'}</div>
                      <div className="pl-12">{'<'}<span className="syntax-tag">CodeMirror</span> <span className="syntax-attr">value</span>={'{code}'} {'/>'}</div>
                      <div className="pl-12">{'<'}<span className="syntax-tag">LiveCursors</span> <span className="syntax-attr">users</span>={'{users}'} {'/>'}</div>
                      <div className="pl-8">{'</'}<span className="syntax-tag">div</span>{'>'}</div>
                      <div className="pl-4">);</div>
                      <div>{'}'};</div>
                    </div>
                  </div>
                </div>
                {/* Floating user cursors */}
                <motion.div
                  animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-32 left-48 flex items-center gap-2 bg-accent-purple/90 text-white text-xs px-2 py-1 rounded-md"
                >
                  <div className="w-2 h-4 border-l-2 border-b-2 border-white" />
                  Sarah
                </motion.div>
                <motion.div
                  animate={{ x: [0, -8, 0], y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-48 right-32 flex items-center gap-2 bg-accent-green/90 text-white text-xs px-2 py-1 rounded-md"
                >
                  <div className="w-2 h-4 border-l-2 border-b-2 border-white" />
                  James
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything You Need to Build Together</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              A complete suite of collaboration tools designed for modern development teams.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-bg-secondary border border-border-default hover-card"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl bg-bg-secondary border border-border-default"
              >
                <p className="text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-text-secondary">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-2xl bg-bg-secondary border border-border-default relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-accent-purple/5" />
            <div className="relative z-10">
              <Terminal className="w-12 h-12 text-accent-blue mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Ready to Start Collaborating?</h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Join thousands of developers who are already building amazing things together.
              </p>
              <Link
                to="/auth?mode=register"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors"
              >
                Create Free Account
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border-default">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-accent-blue" />
            <span className="font-semibold">DevCollab</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <span>2024 DevCollab</span>
            <Globe className="w-4 h-4" />
            <span>Built for developers, by developers</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
