import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Users,
  Code2,
  FolderGit2,
  Star,
  GitFork,
  Terminal,
  Globe,
  Lock,
  Filter,
  X,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { languageOptions } from '@/data/mockData';

export default function SearchPage() {
  const { users, rooms, projects } = useStore();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'developers' | 'rooms' | 'projects'>('all');

  const filteredDevelopers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.skills.some((s) => s.toLowerCase().includes(query.toLowerCase())) ||
      u.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredRooms = rooms.filter(
    (r) =>
      r.isPublic &&
      (r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.language.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const hasResults = filteredDevelopers.length > 0 || filteredRooms.length > 0 || filteredProjects.length > 0;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Discover</h1>
        <p className="text-text-secondary">Find developers, coding rooms, and projects</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, skills, language, or tags..."
          className="w-full pl-12 pr-12 py-3 rounded-xl bg-bg-secondary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-base"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-bg-tertiary text-text-muted"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-8">
        <Filter className="w-4 h-4 text-text-muted" />
        {(['all', 'developers', 'rooms', 'projects'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeFilter === f
                ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
                : 'bg-bg-secondary border border-border-default text-text-secondary hover:text-text-primary'
            }`}
          >
            {f === 'all' ? 'All Results' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {query && !hasResults && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">No results found for "{query}"</p>
        </div>
      )}

      {/* Developers */}
      {(activeFilter === 'all' || activeFilter === 'developers') && filteredDevelopers.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-accent-blue" />
            Developers ({filteredDevelopers.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDevelopers.map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-xl bg-bg-secondary border border-border-default hover-card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img src={user.avatar} alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <h3 className="font-semibold">{user.name}</h3>
                    <p className="text-xs text-text-muted">{user.email}</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-3 line-clamp-2">{user.bio || 'No bio available'}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {user.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-secondary">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span>{user.projects} projects</span>
                  <span>{user.followers} followers</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Rooms */}
      {(activeFilter === 'all' || activeFilter === 'rooms') && filteredRooms.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-accent-purple" />
            Coding Rooms ({filteredRooms.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRooms.map((room, i) => {
              const langColor = languageOptions.find((l) => l.value === room.language)?.color || '#58a6ff';
              return (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-5 rounded-xl bg-bg-secondary border border-border-default hover-card"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${langColor}20` }}
                      >
                        <Terminal className="w-5 h-5" style={{ color: langColor }} />
                      </div>
                      <div>
                        <h3 className="font-semibold">{room.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-text-muted">
                          {room.isPublic ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                          <span>{room.language}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary mb-4">{room.description}</p>
                  <Link
                    to={`/rooms/${room.id}`}
                    className="text-sm text-accent-blue hover:underline"
                  >
                    Join Room →
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects */}
      {(activeFilter === 'all' || activeFilter === 'projects') && filteredProjects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-accent-green" />
            Projects ({filteredProjects.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-xl bg-bg-secondary border border-border-default hover-card"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center">
                      <FolderGit2 className="w-5 h-5 text-accent-green" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{project.name}</h3>
                      <span className="text-xs text-text-muted">{project.language}</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-secondary">
                      {tag}
                    </span>
                  ))}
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
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {!query && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">Start typing to search across developers, rooms, and projects</p>
        </div>
      )}
    </div>
  );
}
