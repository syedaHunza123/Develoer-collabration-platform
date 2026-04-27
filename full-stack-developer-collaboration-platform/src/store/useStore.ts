import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  mockUsers,
  mockRooms,
  mockMessages,
  mockProjects,
  mockTasks,
  mockNotifications,
  type User,
  type Room,
  type Message,
  type Project,
  type Task,
  type Notification,
} from '@/data/mockData';

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  forgotPassword: (email: string) => boolean;

  // Users
  users: User[];
  updateUser: (user: User) => void;
  banUser: (userId: string) => void;

  // Rooms
  rooms: Room[];
  activeRoom: string | null;
  createRoom: (room: Omit<Room, 'id' | 'createdAt' | 'lastActive'>) => Room;
  joinRoom: (roomId: string) => void;
  leaveRoom: (roomId: string) => void;
  updateRoomCode: (roomId: string, code: string) => void;
  setActiveRoom: (roomId: string | null) => void;

  // Messages
  messages: Message[];
  sendMessage: (roomId: string, content: string, type?: Message['type']) => void;

  // Projects
  projects: Project[];
  starProject: (projectId: string) => void;
  forkProject: (projectId: string) => void;
  addComment: (projectId: string, content: string) => void;
  createProject: (project: Omit<Project, 'id' | 'createdAt' | 'stars' | 'forks' | 'comments'>) => void;

  // Tasks
  tasks: Task[];
  createTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, status: Task['status']) => void;

  // Notifications
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;

  // UI
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth
      currentUser: null,
      isAuthenticated: false,
      login: (email, password) => {
        const user = mockUsers.find((u) => u.email === email);
        if (user && password.length >= 6) {
          set({ currentUser: user, isAuthenticated: true });
          return true;
        }
        return false;
      },
      register: (name, email, password) => {
        if (password.length < 6) return false;
        const existing = mockUsers.find((u) => u.email === email);
        if (existing) return false;
        const newUser: User = {
          id: `user-${Date.now()}`,
          name,
          email,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
          bio: '',
          skills: [],
          techStack: [],
          github: '',
          linkedin: '',
          role: 'user',
          status: 'online',
          joinedAt: new Date().toISOString().split('T')[0],
          projects: 0,
          followers: 0,
          following: 0,
        };
        set({ currentUser: newUser, isAuthenticated: true, users: [...get().users, newUser] });
        return true;
      },
      logout: () => {
        set({ currentUser: null, isAuthenticated: false, activeRoom: null });
      },
      forgotPassword: (email) => {
        return mockUsers.some((u) => u.email === email);
      },

      // Users
      users: mockUsers,
      updateUser: (user) => {
        set({
          users: get().users.map((u) => (u.id === user.id ? user : u)),
          currentUser: get().currentUser?.id === user.id ? user : get().currentUser,
        });
      },
      banUser: (userId) => {
        set({ users: get().users.filter((u) => u.id !== userId) });
      },

      // Rooms
      rooms: mockRooms,
      activeRoom: null,
      createRoom: (room) => {
        const newRoom: Room = {
          ...room,
          id: `room-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
          lastActive: new Date().toISOString(),
        };
        set({ rooms: [...get().rooms, newRoom] });
        return newRoom;
      },
      joinRoom: (roomId) => {
        const userId = get().currentUser?.id;
        if (!userId) return;
        set({
          rooms: get().rooms.map((r) =>
            r.id === roomId && !r.members.includes(userId)
              ? { ...r, members: [...r.members, userId] }
              : r
          ),
        });
      },
      leaveRoom: (roomId) => {
        const userId = get().currentUser?.id;
        if (!userId) return;
        set({
          rooms: get().rooms.map((r) =>
            r.id === roomId
              ? { ...r, members: r.members.filter((m) => m !== userId) }
              : r
          ),
        });
      },
      updateRoomCode: (roomId, code) => {
        set({
          rooms: get().rooms.map((r) =>
            r.id === roomId ? { ...r, code, lastActive: new Date().toISOString() } : r
          ),
        });
      },
      setActiveRoom: (roomId) => set({ activeRoom: roomId }),

      // Messages
      messages: mockMessages,
      sendMessage: (roomId, content, type = 'text') => {
        const userId = get().currentUser?.id;
        if (!userId) return;
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          roomId,
          userId,
          content,
          timestamp: new Date().toISOString(),
          type,
        };
        set({ messages: [...get().messages, newMessage] });
      },

      // Projects
      projects: mockProjects,
      starProject: (projectId) => {
        set({
          projects: get().projects.map((p) =>
            p.id === projectId ? { ...p, stars: p.stars + 1 } : p
          ),
        });
      },
      forkProject: (projectId) => {
        set({
          projects: get().projects.map((p) =>
            p.id === projectId ? { ...p, forks: p.forks + 1 } : p
          ),
        });
      },
      addComment: (projectId, content) => {
        const userId = get().currentUser?.id;
        if (!userId) return;
        const comment = {
          id: `c-${Date.now()}`,
          userId,
          content,
          timestamp: new Date().toISOString(),
        };
        set({
          projects: get().projects.map((p) =>
            p.id === projectId ? { ...p, comments: [...p.comments, comment] } : p
          ),
        });
      },
      createProject: (project) => {
        const newProject: Project = {
          ...project,
          id: `proj-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
          stars: 0,
          forks: 0,
          comments: [],
        };
        set({ projects: [...get().projects, newProject] });
      },

      // Tasks
      tasks: mockTasks,
      createTask: (task) => {
        const newTask: Task = {
          ...task,
          id: `t-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
        };
        set({ tasks: [...get().tasks, newTask] });
      },
      updateTask: (taskId, updates) => {
        set({
          tasks: get().tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
        });
      },
      deleteTask: (taskId) => {
        set({ tasks: get().tasks.filter((t) => t.id !== taskId) });
      },
      moveTask: (taskId, status) => {
        set({
          tasks: get().tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
        });
      },

      // Notifications
      notifications: mockNotifications,
      markNotificationRead: (id) => {
        set({
          notifications: get().notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        });
      },
      markAllRead: () => {
        set({
          notifications: get().notifications.map((n) => ({ ...n, read: true })),
        });
      },
      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: `n-${Date.now()}`,
          timestamp: new Date().toISOString(),
          read: false,
        };
        set({ notifications: [newNotification, ...get().notifications] });
      },

      // UI
      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      activeTab: 'dashboard',
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    {
      name: 'devcollab-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        rooms: state.rooms,
        messages: state.messages,
        projects: state.projects,
        tasks: state.tasks,
        notifications: state.notifications,
      }),
    }
  )
);
