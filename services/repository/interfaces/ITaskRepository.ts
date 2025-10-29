// services/repository/interfaces/ITaskRepository.ts
import { Task, TaskRequestDTO, TaskStatusUpdateDTO } from '../../../types';

export interface ITaskRepository {
  // Tạo task mới
  createTask(taskData: TaskRequestDTO): Promise<Task>;
  
  // Lấy tất cả tasks
  getAllTasks(): Promise<Task[]>;
  
  // Lấy task theo ID
  getTaskById(id: number): Promise<Task>;
  
  // Cập nhật task
  updateTask(id: number, taskData: TaskRequestDTO): Promise<Task>;
  
  // Cập nhật chỉ status của task
  updateTaskStatus(id: number, statusData: TaskStatusUpdateDTO): Promise<Task>;
  
  // Xóa task
  deleteTask(id: number): Promise<void>;
}
