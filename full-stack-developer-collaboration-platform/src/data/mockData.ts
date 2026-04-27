export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  skills: string[];
  techStack: string[];
  github: string;
  linkedin: string;
  role: 'user' | 'admin' | 'team_admin';
  status: 'online' | 'offline' | 'away';
  joinedAt: string;
  projects: number;
  followers: number;
  following: number;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  language: string;
  isPublic: boolean;
  ownerId: string;
  members: string[];
  code: string;
  createdAt: string;
  lastActive: string;
}

export interface Message {
  id: string;
  roomId: string;
  userId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'image';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string;
  tags: string[];
  stars: number;
  forks: number;
  comments: Comment[];
  createdAt: string;
  language: string;
}

export interface Comment {
  id: string;
  userId: string;
  content: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assigneeId: string | null;
  deadline: string;
  createdAt: string;
  tags: string[];
}

export interface Notification {
  id: string;
  type: 'message' | 'invite' | 'task' | 'comment' | 'request';
  title: string;
  content: string;
  read: boolean;
  timestamp: string;
  userId: string;
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Chen',
    email: 'alex@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Full-stack developer passionate about open source and real-time collaboration tools.',
    skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'Docker'],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    github: 'github.com/alexchen',
    linkedin: 'linkedin.com/in/alexchen',
    role: 'admin',
    status: 'online',
    joinedAt: '2023-01-15',
    projects: 24,
    followers: 342,
    following: 128,
  },
  {
    id: '2',
    name: 'Sarah Miller',
    email: 'sarah@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    bio: 'Frontend specialist with a love for beautiful UI/UX and animation.',
    skills: ['React', 'Vue', 'CSS', 'Figma', 'Tailwind'],
    techStack: ['React', 'Next.js', 'Tailwind', 'Framer Motion', 'Vercel'],
    github: 'github.com/sarahmiller',
    linkedin: 'linkedin.com/in/sarahmiller',
    role: 'team_admin',
    status: 'online',
    joinedAt: '2023-03-20',
    projects: 18,
    followers: 256,
    following: 89,
  },
  {
    id: '3',
    name: 'James Wilson',
    email: 'james@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    bio: 'Backend engineer focused on distributed systems and microservices.',
    skills: ['Go', 'Rust', 'Kubernetes', 'Kafka', 'PostgreSQL'],
    techStack: ['Go', 'gRPC', 'Kubernetes', 'PostgreSQL', 'Prometheus'],
    github: 'github.com/jameswilson',
    linkedin: 'linkedin.com/in/jameswilson',
    role: 'user',
    status: 'away',
    joinedAt: '2023-06-10',
    projects: 12,
    followers: 178,
    following: 95,
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    bio: 'DevOps engineer and cloud architect. Automating everything.',
    skills: ['AWS', 'Terraform', 'Docker', 'CI/CD', 'Python'],
    techStack: ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'Python'],
    github: 'github.com/emilydavis',
    linkedin: 'linkedin.com/in/emilydavis',
    role: 'user',
    status: 'offline',
    joinedAt: '2023-08-05',
    projects: 15,
    followers: 201,
    following: 112,
  },
  {
    id: '5',
    name: 'Michael Brown',
    email: 'michael@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    bio: 'Mobile developer building cross-platform apps with React Native.',
    skills: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'GraphQL'],
    techStack: ['React Native', 'Expo', 'Firebase', 'GraphQL', 'TypeScript'],
    github: 'github.com/michaelbrown',
    linkedin: 'linkedin.com/in/michaelbrown',
    role: 'user',
    status: 'online',
    joinedAt: '2023-09-12',
    projects: 9,
    followers: 134,
    following: 67,
  },
  {
    id: '6',
    name: 'Lisa Wang',
    email: 'lisa@devcollab.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    bio: 'AI/ML engineer exploring the frontiers of generative AI.',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision'],
    techStack: ['Python', 'PyTorch', 'FastAPI', 'Docker', 'AWS SageMaker'],
    github: 'github.com/lisawang',
    linkedin: 'linkedin.com/in/lisawang',
    role: 'team_admin',
    status: 'online',
    joinedAt: '2023-11-01',
    projects: 11,
    followers: 289,
    following: 145,
  },
];

export const mockRooms: Room[] = [
  {
    id: 'room-1',
    name: 'E-Commerce API',
    description: 'Building a scalable e-commerce backend with microservices',
    language: 'typescript',
    isPublic: true,
    ownerId: '1',
    members: ['1', '2', '3'],
    code: `import express from 'express';
import cors from 'cors';
import { createServer } from 'http';

const app = express();
app.use(cors());
app.use(express.json());

// Product routes
app.get('/api/products', async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

app.post('/api/products', async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

// Order routes
app.get('/api/orders/:id', async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

const server = createServer(app);
server.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
    createdAt: '2024-01-10',
    lastActive: '2024-01-15T14:30:00',
  },
  {
    id: 'room-2',
    name: 'React Dashboard',
    description: 'Real-time analytics dashboard with WebSocket updates',
    language: 'typescript',
    isPublic: true,
    ownerId: '2',
    members: ['1', '2', '5'],
    code: `import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis } from 'recharts';
import { useWebSocket } from './hooks/useWebSocket';

export const AnalyticsDashboard = () => {
  const [metrics, setMetrics] = useState([]);
  const { data, isConnected } = useWebSocket('ws://localhost:8080');

  useEffect(() => {
    if (data) {
      setMetrics(prev => [...prev.slice(-50), data]);
    }
  }, [data]);

  return (
    <div className="dashboard">
      <header>
        <h1>Real-time Analytics</h1>
        <ConnectionStatus connected={isConnected} />
      </header>
      <LineChart width={800} height={400} data={metrics}>
        <XAxis dataKey="timestamp" />
        <YAxis />
        <Line type="monotone" dataKey="value" stroke="#8884d8" />
      </LineChart>
    </div>
  );
};`,
    createdAt: '2024-01-12',
    lastActive: '2024-01-15T16:45:00',
  },
  {
    id: 'room-3',
    name: 'ML Pipeline',
    description: 'Data preprocessing and model training pipeline',
    language: 'python',
    isPublic: false,
    ownerId: '6',
    members: ['6', '1', '4'],
    code: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

def preprocess_data(df):
    # Handle missing values
    df = df.fillna(df.mean())
    
    # Feature engineering
    df['feature_ratio'] = df['feature_a'] / df['feature_b']
    df['log_feature'] = np.log1p(df['numeric_feature'])
    
    return df

def train_model(X, y):
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42
    )
    
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    
    print(f'Model accuracy: {accuracy:.4f}')
    return model

if __name__ == '__main__':
    data = pd.read_csv('dataset.csv')
    processed = preprocess_data(data)
    model = train_model(processed.drop('target', axis=1), processed['target'])`,
    createdAt: '2024-01-14',
    lastActive: '2024-01-15T10:20:00',
  },
  {
    id: 'room-4',
    name: 'Go Microservice',
    description: 'Authentication service with JWT and Redis',
    language: 'go',
    isPublic: true,
    ownerId: '3',
    members: ['3', '4'],
    code: `package main

import (
	"context"
	"fmt"
	"net/http"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/redis/go-redis/v9"
)

type Claims struct {
	UserID string \`json:"user_id"\`
	Role   string \`json:"role"\`
	jwt.RegisteredClaims
}

func generateToken(userID, role string) (string, error) {
	claims := Claims{
		UserID: userID,
		Role:   role,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte("secret-key"))
}

func authMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		tokenString := r.Header.Get("Authorization")
		if tokenString == "" {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	rdb := redis.NewClient(&redis.Options{
		Addr: "localhost:6379",
	})
	defer rdb.Close()

	mux := http.NewServeMux()
	mux.Handle("/api/", authMiddleware(http.HandlerFunc(handleAPI)))

	fmt.Println("Server starting on :8080")
	http.ListenAndServe(":8080", mux)
}`,
    createdAt: '2024-01-08',
    lastActive: '2024-01-15T09:15:00',
  },
];

export const mockMessages: Message[] = [
  { id: 'm1', roomId: 'room-1', userId: '1', content: 'Hey team, I just pushed the new product routes!', timestamp: '2024-01-15T14:00:00', type: 'text' },
  { id: 'm2', roomId: 'room-1', userId: '2', content: 'Nice! I\'ll review the PR now.', timestamp: '2024-01-15T14:05:00', type: 'text' },
  { id: 'm3', roomId: 'room-1', userId: '3', content: 'The order service looks solid. Should we add caching?', timestamp: '2024-01-15T14:10:00', type: 'text' },
  { id: 'm4', roomId: 'room-1', userId: '1', content: 'Good idea, let\'s use Redis for that.', timestamp: '2024-01-15T14:12:00', type: 'text' },
  { id: 'm5', roomId: 'room-2', userId: '2', content: 'Dashboard components are ready for integration', timestamp: '2024-01-15T16:30:00', type: 'text' },
  { id: 'm6', roomId: 'room-2', userId: '5', content: 'The WebSocket hook is working perfectly!', timestamp: '2024-01-15T16:35:00', type: 'text' },
  { id: 'm7', roomId: 'room-3', userId: '6', content: 'Model accuracy improved to 94.2% with the new features', timestamp: '2024-01-15T10:00:00', type: 'text' },
  { id: 'm8', roomId: 'room-3', userId: '4', content: 'Great work! I\'ll set up the deployment pipeline.', timestamp: '2024-01-15T10:15:00', type: 'text' },
];

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'DevCollab Platform',
    description: 'Real-time collaborative coding platform for developer teams',
    ownerId: '1',
    tags: ['React', 'Node.js', 'Socket.io', 'TypeScript'],
    stars: 342,
    forks: 56,
    comments: [
      { id: 'c1', userId: '2', content: 'Amazing project! The real-time sync is flawless.', timestamp: '2024-01-14T10:00:00' },
      { id: 'c2', userId: '3', content: 'Would love to contribute to the backend.', timestamp: '2024-01-14T12:00:00' },
    ],
    createdAt: '2023-12-01',
    language: 'TypeScript',
  },
  {
    id: 'proj-2',
    name: 'AI Code Reviewer',
    description: 'Automated code review using LLMs and static analysis',
    ownerId: '6',
    tags: ['Python', 'OpenAI', 'AST', 'GitHub Actions'],
    stars: 189,
    forks: 23,
    comments: [
      { id: 'c3', userId: '1', content: 'This saved us so much time in code reviews!', timestamp: '2024-01-10T09:00:00' },
    ],
    createdAt: '2023-11-15',
    language: 'Python',
  },
  {
    id: 'proj-3',
    name: 'Kubernetes Dashboard',
    description: 'Beautiful and intuitive K8s cluster management UI',
    ownerId: '4',
    tags: ['React', 'Go', 'Kubernetes', 'WebSocket'],
    stars: 267,
    forks: 41,
    comments: [],
    createdAt: '2023-10-20',
    language: 'Go',
  },
  {
    id: 'proj-4',
    name: 'Mobile Chat SDK',
    description: 'Cross-platform chat SDK with end-to-end encryption',
    ownerId: '5',
    tags: ['React Native', 'TypeScript', 'Crypto', 'Firebase'],
    stars: 156,
    forks: 18,
    comments: [
      { id: 'c4', userId: '2', content: 'Clean API design. Easy to integrate.', timestamp: '2024-01-12T15:00:00' },
    ],
    createdAt: '2023-12-10',
    language: 'TypeScript',
  },
  {
    id: 'proj-5',
    name: 'GraphQL Federation',
    description: 'Schema stitching and federation gateway for microservices',
    ownerId: '3',
    tags: ['GraphQL', 'Node.js', 'Apollo', 'Docker'],
    stars: 98,
    forks: 12,
    comments: [],
    createdAt: '2023-09-05',
    language: 'TypeScript',
  },
  {
    id: 'proj-6',
    name: 'Design System',
    description: 'Comprehensive UI component library with accessibility',
    ownerId: '2',
    tags: ['React', 'Storybook', 'Tailwind', 'A11y'],
    stars: 412,
    forks: 67,
    comments: [
      { id: 'c5', userId: '1', content: 'Best design system I\'ve used. Great docs too!', timestamp: '2024-01-13T11:00:00' },
      { id: 'c6', userId: '5', content: 'The theming system is incredibly flexible.', timestamp: '2024-01-13T14:00:00' },
    ],
    createdAt: '2023-08-01',
    language: 'TypeScript',
  },
];

export const mockTasks: Task[] = [
  { id: 't1', title: 'Setup CI/CD pipeline', description: 'Configure GitHub Actions for automated testing and deployment', status: 'done', priority: 'high', assigneeId: '4', deadline: '2024-01-20', createdAt: '2024-01-10', tags: ['DevOps', 'CI/CD'] },
  { id: 't2', title: 'Implement WebSocket auth', description: 'Add JWT authentication to WebSocket connections', status: 'in_progress', priority: 'high', assigneeId: '3', deadline: '2024-01-25', createdAt: '2024-01-12', tags: ['Backend', 'Auth'] },
  { id: 't3', title: 'Design mobile responsive layout', description: 'Ensure all pages work on mobile and tablet', status: 'todo', priority: 'medium', assigneeId: '2', deadline: '2024-01-30', createdAt: '2024-01-13', tags: ['Frontend', 'Design'] },
  { id: 't4', title: 'Optimize database queries', description: 'Add indexes and optimize slow queries', status: 'review', priority: 'high', assigneeId: '1', deadline: '2024-01-22', createdAt: '2024-01-11', tags: ['Backend', 'Performance'] },
  { id: 't5', title: 'Write API documentation', description: 'Document all REST and GraphQL endpoints', status: 'todo', priority: 'low', assigneeId: '5', deadline: '2024-02-05', createdAt: '2024-01-14', tags: ['Docs'] },
  { id: 't6', title: 'Implement real-time cursors', description: 'Show other users\' cursors in the code editor', status: 'in_progress', priority: 'medium', assigneeId: '2', deadline: '2024-01-28', createdAt: '2024-01-13', tags: ['Frontend', 'Real-time'] },
  { id: 't7', title: 'Add code linting rules', description: 'Setup ESLint and Prettier configuration', status: 'done', priority: 'low', assigneeId: '1', deadline: '2024-01-18', createdAt: '2024-01-09', tags: ['Tooling'] },
  { id: 't8', title: 'Load testing', description: 'Perform load testing with 1000 concurrent users', status: 'todo', priority: 'high', assigneeId: '3', deadline: '2024-02-01', createdAt: '2024-01-15', tags: ['Backend', 'Testing'] },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'invite', title: 'Room Invitation', content: 'Sarah Miller invited you to "React Dashboard"', read: false, timestamp: '2024-01-15T16:00:00', userId: '2' },
  { id: 'n2', type: 'task', title: 'Task Assigned', content: 'You were assigned "Optimize database queries"', read: false, timestamp: '2024-01-15T14:00:00', userId: '1' },
  { id: 'n3', type: 'comment', title: 'New Comment', content: 'Alex Chen commented on "DevCollab Platform"', read: true, timestamp: '2024-01-14T10:00:00', userId: '1' },
  { id: 'n4', type: 'message', title: 'New Message', content: 'James Wilson: "Should we add caching?"', read: false, timestamp: '2024-01-15T14:10:00', userId: '3' },
  { id: 'n5', type: 'request', title: 'Collaboration Request', content: 'Emily Davis wants to collaborate on "ML Pipeline"', read: false, timestamp: '2024-01-15T09:00:00', userId: '4' },
];

export const languageOptions = [
  { value: 'typescript', label: 'TypeScript', color: '#3178c6' },
  { value: 'javascript', label: 'JavaScript', color: '#f7df1e' },
  { value: 'python', label: 'Python', color: '#3776ab' },
  { value: 'go', label: 'Go', color: '#00add8' },
  { value: 'rust', label: 'Rust', color: '#dea584' },
  { value: 'java', label: 'Java', color: '#b07219' },
  { value: 'cpp', label: 'C++', color: '#f34b7d' },
  { value: 'html', label: 'HTML', color: '#e34c26' },
  { value: 'css', label: 'CSS', color: '#563d7c' },
  { value: 'sql', label: 'SQL', color: '#e38c00' },
];
