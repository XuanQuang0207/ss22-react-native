// services/repository/implementations/TaskRepository.ts
import { Task, TaskRequestDTO, TaskStatusUpdateDTO } from '../../../types';
import { ITaskRepository } from '../interfaces/ITaskRepository';

const BASE_URL = 'http://localhost:8080/api/v1';

class TaskRepository implements ITaskRepository {
  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async createTask(taskData: TaskRequestDTO): Promise<Task> {
    return this.makeRequest<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async getAllTasks(): Promise<Task[]> {
    return this.makeRequest<Task[]>('/tasks');
  }

  async getTaskById(id: number): Promise<Task> {
    return this.makeRequest<Task>(`/tasks/${id}`);
  }

  async updateTask(id: number, taskData: TaskRequestDTO): Promise<Task> {
    return this.makeRequest<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async updateTaskStatus(id: number, statusData: TaskStatusUpdateDTO): Promise<Task> {
    return this.makeRequest<Task>(`/tasks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(statusData),
    });
  }

  async deleteTask(id: number): Promise<void> {
    await this.makeRequest(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export default TaskRepository;
