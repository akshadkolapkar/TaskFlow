
export type Role = 'Admin' | 'Member';

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: Role;
}

export type TaskStatus = 'Todo' | 'In-Progress' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  projectId: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'archived' | 'pending';
  progress: number;
  taskCount: number;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  taskId: string;
  action: string;
  timestamp: string;
}
