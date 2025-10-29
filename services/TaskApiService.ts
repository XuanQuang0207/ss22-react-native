// services/TaskApiService.ts
import { Task, TaskRequestDTO, TaskResponseDTO, TaskStatusUpdateDTO } from '../types';

const BASE_URL = 'http://localhost:8080/api/v1';

class TaskApiService {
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

  // Tạo task mới
  async createTask(taskData: TaskRequestDTO): Promise<TaskResponseDTO> {
    return this.makeRequest<TaskResponseDTO>('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  // Lấy tất cả tasks
  async getAllTasks(): Promise<TaskResponseDTO[]> {
    return this.makeRequest<TaskResponseDTO[]>('/tasks');
  }

  // Lấy task theo ID
  async getTaskById(id: number): Promise<TaskResponseDTO> {
    return this.makeRequest<TaskResponseDTO>(`/tasks/${id}`);
  }

  // Cập nhật task
  async updateTask(id: number, taskData: TaskRequestDTO): Promise<TaskResponseDTO> {
    return this.makeRequest<TaskResponseDTO>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  // Cập nhật chỉ status của task
  async updateTaskStatus(id: number, statusData: TaskStatusUpdateDTO): Promise<TaskResponseDTO> {
    return this.makeRequest<TaskResponseDTO>(`/tasks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(statusData),
    });
  }

  // Xóa task
  async deleteTask(id: number): Promise<void> {
    await this.makeRequest(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const taskApiService = new TaskApiService();

