// types.ts
export enum TaskPriority {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM", 
  LOW = "LOW",
}

export enum TaskStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
}

export interface Task {
  id: number;
  name: string;
  priority: TaskPriority;
  status: TaskStatus;
  description: string;
}

// Dùng cho Form
export interface TaskFormData {
  name: string;
  priority: TaskPriority;
  description: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Task API Request/Response
export interface TaskRequestDTO {
  name: string;
  priority: TaskPriority;
  description: string;
}

export interface TaskResponseDTO {
  id: number;
  name: string;
  priority: TaskPriority;
  status: TaskStatus;
  description: string;
}

export interface TaskStatusUpdateDTO {
  status: TaskStatus;
}
