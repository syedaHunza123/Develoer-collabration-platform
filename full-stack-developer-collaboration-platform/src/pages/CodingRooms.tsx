import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Plus,
  Search,
  Globe,
  Lock,
  Users,
  Clock,
  Terminal,
  X,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { languageOptions } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';

export default function CodingRooms() {
  const { rooms, currentUser, createRoom, joinRoom, users } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState<'all' | 'mine' | 'public'>('all');
  const [newRoom, setNewRoom] = useState({
    name: '',
    description: '',
    language: 'typescript',
    isPublic: true,
  });

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'mine'
        ? room.ownerId === currentUser?.id
        : room.isPublic;
    return matchesSearch && matchesFilter;
  });

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoom.name.trim()) return;
    createRoom({
      ...newRoom,
      ownerId: currentUser!.id,
      members: [currentUser!.id],
      code: `// Welcome to ${newRoom.name}\n// Start coding together!`,
    });
    setShowCreate(false);
    setNewRoom({ name: '', description: '', language: 'typescript', isPublic: true });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Coding Rooms</h1>
          <p className="text-text-secondary">Create or join collaborative coding sessions</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          New Room
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rooms..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-secondary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-muted" />
          {(['all', 'mine', 'public'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
                  : 'bg-bg-secondary border border-border-default text-text-secondary hover:text-text-primary'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRooms.map((room, i) => {
          const owner = users.find((u) => u.id === room.ownerId);
          const langColor = languageOptions.find((l) => l.value === room.language)?.color || '#58a6ff';
          const isMember = room.members.includes(currentUser?.id || '');

          return (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl bg-bg-secondary border border-border-default hover:border-accent-blue/30 transition-all hover-card group"
            >
              <div className="p-5">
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
                        <span>{room.isPublic ? 'Public' : 'Private'}</span>
                        <span className="w-1 h-1 rounded-full bg-text-muted" />
                        <span
                          className="px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: `${langColor}20`, color: langColor }}
                        >
                          {room.language}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-text-secondary mb-4 line-clamp-2">{room.description}</p>

                <div className="flex items-center justify-between">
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
                  <div className="flex items-center gap-2">
                    <img src={owner?.avatar} alt="" className="w-6 h-6 rounded-full" title={`Owner: ${owner?.name}`} />
                  </div>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-border-default flex items-center justify-between">
                {isMember ? (
                  <Link
                    to={`/rooms/${room.id}`}
                    className="flex items-center gap-1 text-sm text-accent-blue hover:underline"
                  >
                    Open Editor <ChevronRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={() => joinRoom(room.id)}
                    className="text-sm text-accent-green hover:underline"
                  >
                    Join Room
                  </button>
                )}
                <div className="flex -space-x-2">
                  {room.members.slice(0, 3).map((memberId) => {
                    const member = users.find((u) => u.id === memberId);
                    return (
                      <img
                        key={memberId}
                        src={member?.avatar}
                        alt=""
                        className="w-6 h-6 rounded-full border-2 border-bg-secondary"
                        title={member?.name}
                      />
                    );
                  })}
                  {room.members.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-bg-tertiary border-2 border-bg-secondary flex items-center justify-center text-xs text-text-muted">
                      +{room.members.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-16">
          <Code2 className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">No rooms found matching your criteria</p>
        </div>
      )}

      {/* Create Room Modal */}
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
                <h2 className="text-xl font-bold">Create Coding Room</h2>
                <button
                  onClick={() => setShowCreate(false)}
                  className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateRoom} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Room Name</label>
                  <input
                    type="text"
                    value={newRoom.name}
                    onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
                    placeholder="My Awesome Project"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Description</label>
                  <textarea
                    value={newRoom.description}
                    onChange={(e) => setNewRoom({ ...newRoom, description: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm resize-none h-20"
                    placeholder="What are you building?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Language</label>
                  <select
                    value={newRoom.language}
                    onChange={(e) => setNewRoom({ ...newRoom, language: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
                  >
                    {languageOptions.map((lang) => (
                      <option key={lang.value} value={lang.value}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setNewRoom({ ...newRoom, isPublic: !newRoom.isPublic })}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      newRoom.isPublic
                        ? 'bg-accent-green/10 text-accent-green border border-accent-green/20'
                        : 'bg-bg-tertiary text-text-secondary border border-border-default'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                    Public
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewRoom({ ...newRoom, isPublic: !newRoom.isPublic })}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      !newRoom.isPublic
                        ? 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                        : 'bg-bg-tertiary text-text-secondary border border-border-default'
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    Private
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-accent-blue text-white font-medium hover:bg-accent-blue/90 transition-colors"
                >
                  Create Room
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
