import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GitBranch,
  Link2,
  Calendar,
  Code2,
  Star,
  GitFork,
  FolderGit2,
  Edit3,
  Save,
  X,
  Award,
} from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function Profile() {
  const { currentUser, projects, updateUser } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(currentUser);

  const userProjects = projects.filter((p) => p.ownerId === currentUser?.id);

  const handleSave = () => {
    if (editForm) {
      updateUser(editForm);
      setIsEditing(false);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-bg-secondary border border-border-default overflow-hidden mb-6"
      >
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-accent-blue/20 via-accent-purple/20 to-accent-green/20" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-12 mb-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-24 h-24 rounded-xl border-4 border-bg-secondary bg-bg-secondary"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{currentUser.name}</h1>
              <p className="text-text-secondary">{currentUser.email}</p>
            </div>
            <button
              onClick={() => {
                setEditForm(currentUser);
                setIsEditing(!isEditing);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-tertiary hover:bg-bg-primary border border-border-default transition-colors text-sm font-medium"
            >
              {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Bio</label>
                <textarea
                  value={editForm?.bio || ''}
                  onChange={(e) => setEditForm(editForm ? { ...editForm, bio: e.target.value } : null)}
                  className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm resize-none h-20"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">GitHub</label>
                  <input
                    type="text"
                    value={editForm?.github || ''}
                    onChange={(e) => setEditForm(editForm ? { ...editForm, github: e.target.value } : null)}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">LinkedIn</label>
                  <input
                    type="text"
                    value={editForm?.linkedin || ''}
                    onChange={(e) => setEditForm(editForm ? { ...editForm, linkedin: e.target.value } : null)}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Skills (comma separated)</label>
                <input
                  type="text"
                  value={editForm?.skills.join(', ') || ''}
                  onChange={(e) =>
                    setEditForm(
                      editForm
                        ? { ...editForm, skills: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) }
                        : null
                    )
                  }
                  className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue outline-none text-sm"
                />
              </div>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          ) : (
            <>
              <p className="text-text-secondary mb-4">{currentUser.bio || 'No bio yet.'}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
                {currentUser.github && (
                  <a href={`https://${currentUser.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-accent-blue transition-colors">
                    <GitBranch className="w-4 h-4" />
                    {currentUser.github}
                  </a>
                )}
                {currentUser.linkedin && (
                  <a href={`https://${currentUser.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-accent-blue transition-colors">
                    <Link2 className="w-4 h-4" />
                    {currentUser.linkedin}
                  </a>
                )}
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Joined {currentUser.joinedAt}
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
            <h3 className="font-semibold mb-4">Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-lg bg-bg-primary">
                <p className="text-xl font-bold">{currentUser.projects}</p>
                <p className="text-xs text-text-muted">Projects</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-bg-primary">
                <p className="text-xl font-bold">{currentUser.followers}</p>
                <p className="text-xs text-text-muted">Followers</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-bg-primary">
                <p className="text-xl font-bold">{currentUser.following}</p>
                <p className="text-xs text-text-muted">Following</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-bg-primary">
                <p className="text-xl font-bold">{userProjects.reduce((acc, p) => acc + p.stars, 0)}</p>
                <p className="text-xs text-text-muted">Total Stars</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
            <h3 className="font-semibold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.skills.length > 0 ? (
                currentUser.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 rounded-lg bg-accent-blue/10 text-accent-blue text-sm font-medium">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-text-muted">No skills listed</p>
              )}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
            <h3 className="font-semibold mb-4">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.techStack.length > 0 ? (
                currentUser.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-lg bg-bg-tertiary text-text-secondary text-sm">
                    {tech}
                  </span>
                ))
              ) : (
                <p className="text-sm text-text-muted">No tech stack listed</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Projects */}
          <div className="rounded-xl bg-bg-secondary border border-border-default">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-default">
              <h3 className="font-semibold flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-accent-green" />
                My Projects
              </h3>
              <span className="text-sm text-text-muted">{userProjects.length} total</span>
            </div>
            <div className="divide-y divide-border-default">
              {userProjects.map((project) => (
                <div key={project.id} className="px-5 py-4 hover:bg-bg-tertiary/30 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{project.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-bg-tertiary text-text-muted">
                      {project.language}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">{project.description}</p>
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {project.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {project.forks}
                    </span>
                    <span className="flex items-center gap-1">
                      <Code2 className="w-4 h-4" />
                      {project.tags.slice(0, 3).join(', ')}
                    </span>
                  </div>
                </div>
              ))}
              {userProjects.length === 0 && (
                <div className="px-5 py-8 text-center text-text-secondary">
                  No projects yet. Share your first project!
                </div>
              )}
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-xl bg-bg-secondary border border-border-default p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-accent-yellow" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-bg-primary">
                <div className="w-8 h-8 rounded-full bg-accent-green/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-accent-green" />
                </div>
                <div>
                  <p className="text-sm">Starred <span className="text-accent-blue">DevCollab Platform</span></p>
                  <p className="text-xs text-text-muted">2 days ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-bg-primary">
                <div className="w-8 h-8 rounded-full bg-accent-blue/10 flex items-center justify-center">
                  <FolderGit2 className="w-4 h-4 text-accent-blue" />
                </div>
                <div>
                  <p className="text-sm">Created project <span className="text-accent-blue">AI Code Reviewer</span></p>
                  <p className="text-xs text-text-muted">1 week ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-bg-primary">
                <div className="w-8 h-8 rounded-full bg-accent-purple/10 flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-accent-purple" />
                </div>
                <div>
                  <p className="text-sm">Contributed to <span className="text-accent-blue">React Dashboard</span></p>
                  <p className="text-xs text-text-muted">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
