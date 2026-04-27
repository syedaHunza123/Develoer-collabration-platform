import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  Star,
  GitFork,
  MessageCircle,
  Search,
  Plus,
  X,
  Tag,
  Code2,
  Heart,
  Send,
  ExternalLink,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

export default function Projects() {
  const { projects, users, currentUser, starProject, forkProject, addComment, createProject } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    tags: '',
    language: 'TypeScript',
  });

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name.trim()) return;
    createProject({
      name: newProject.name,
      description: newProject.description,
      ownerId: currentUser!.id,
      tags: newProject.tags.split(',').map((t) => t.trim()).filter(Boolean),
      language: newProject.language,
    });
    setShowCreate(false);
    setNewProject({ name: '', description: '', tags: '', language: 'TypeScript' });
  };

  const handleAddComment = (projectId: string) => {
    if (!commentInput.trim()) return;
    addComment(projectId, commentInput);
    setCommentInput('');
  };

  const selectedProjectData = projects.find((p) => p.id === selectedProject);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Projects</h1>
          <p className="text-text-secondary">Discover and share amazing developer projects</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects by name, description, or tags..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-secondary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
        />
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((project, i) => {
          const owner = users.find((u) => u.id === project.ownerId);
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl bg-bg-secondary border border-border-default hover-card group cursor-pointer"
              onClick={() => setSelectedProject(project.id)}
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center">
                      <FolderGit2 className="w-5 h-5 text-accent-green" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-accent-blue transition-colors">{project.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-text-muted">
                        <Code2 className="w-3 h-3" />
                        <span>{project.language}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-text-secondary mb-4 line-clamp-2">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-full bg-bg-tertiary text-text-secondary flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        starProject(project.id);
                      }}
                      className="flex items-center gap-1 hover:text-accent-yellow transition-colors"
                    >
                      <Star className="w-4 h-4" />
                      {project.stars}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        forkProject(project.id);
                      }}
                      className="flex items-center gap-1 hover:text-accent-blue transition-colors"
                    >
                      <GitFork className="w-4 h-4" />
                      {project.forks}
                    </button>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {project.comments.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src={owner?.avatar} alt="" className="w-6 h-6 rounded-full" title={owner?.name} />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <FolderGit2 className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">No projects found</p>
        </div>
      )}

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProjectData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] bg-bg-secondary border border-border-default rounded-xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border-default">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-green/10 flex items-center justify-center">
                    <FolderGit2 className="w-5 h-5 text-accent-green" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedProjectData.name}</h2>
                    <p className="text-sm text-text-muted">
                      by {users.find((u) => u.id === selectedProjectData.ownerId)?.name} ·{' '}
                      {formatDistanceToNow(new Date(selectedProjectData.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <p className="text-text-secondary mb-4">{selectedProjectData.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProjectData.tags.map((tag) => (
                    <span key={tag} className="text-sm px-3 py-1 rounded-full bg-bg-tertiary text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 mb-8">
                  <button
                    onClick={() => starProject(selectedProjectData.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-tertiary hover:bg-accent-yellow/10 hover:text-accent-yellow transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span className="font-medium">{selectedProjectData.stars}</span>
                    <span className="text-text-muted">stars</span>
                  </button>
                  <button
                    onClick={() => forkProject(selectedProjectData.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-tertiary hover:bg-accent-blue/10 hover:text-accent-blue transition-colors"
                  >
                    <GitFork className="w-4 h-4" />
                    <span className="font-medium">{selectedProjectData.forks}</span>
                    <span className="text-text-muted">forks</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-tertiary hover:bg-bg-primary transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>View Code</span>
                  </button>
                </div>

                {/* Comments */}
                <div className="border-t border-border-default pt-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-accent-blue" />
                    Comments ({selectedProjectData.comments.length})
                  </h3>

                  <div className="space-y-4 mb-6">
                    {selectedProjectData.comments.map((comment) => {
                      const commenter = users.find((u) => u.id === comment.userId);
                      return (
                        <div key={comment.id} className="flex gap-3">
                          <img src={commenter?.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{commenter?.name}</span>
                              <span className="text-xs text-text-muted">
                                {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
                              </span>
                            </div>
                            <p className="text-sm text-text-secondary mt-1">{comment.content}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 px-4 py-2 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleAddComment(selectedProjectData.id);
                      }}
                    />
                    <button
                      onClick={() => handleAddComment(selectedProjectData.id)}
                      className="p-2 rounded-lg bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Project Modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowCreate(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-bg-secondary border border-border-default rounded-xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Share New Project</h2>
                <button onClick={() => setShowCreate(false)} className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Project Name</label>
                  <input
                    type="text"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                    placeholder="My Awesome Project"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Description</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm resize-none h-20"
                    placeholder="What does this project do?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Tags (comma separated)</label>
                  <input
                    type="text"
                    value={newProject.tags}
                    onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                    placeholder="React, TypeScript, API"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Primary Language</label>
                  <select
                    value={newProject.language}
                    onChange={(e) => setNewProject({ ...newProject, language: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                  >
                    {['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'Java', 'C++'].map((lang) => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="w-full py-2.5 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors">
                  Share Project
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
