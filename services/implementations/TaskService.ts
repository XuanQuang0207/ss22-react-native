// services/implementations/TaskService.ts
import { Task, TaskRequestDTO, TaskStatusUpdateDTO } from '../../types';
import { ITaskService } from '../interfaces/ITaskService';
import { ITaskRepository } from '../repository/interfaces/ITaskRepository';

class TaskService implements ITaskService {
  private taskRepository: ITaskRepository;

  constructor(taskRepository: ITaskRepository) {
    this.taskRepository = taskRepository;
  }

  async createTask(taskData: TaskRequestDTO): Promise<Task> {
    try {
      return await this.taskRepository.createTask(taskData);
    } catch (error) {
      console.error('Error creating task:', error);
      throw new Error('Không thể tạo công việc mới');
    }
  }

  async getAllTasks(): Promise<Task[]> {
    try {
      return await this.taskRepository.getAllTasks();
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw new Error('Không thể tải danh sách công việc');
    }
  }

  async getTaskById(id: number): Promise<Task> {
    try {
      return await this.taskRepository.getTaskById(id);
    } catch (error) {
      console.error('Error fetching task:', error);
      throw new Error('Không thể tải thông tin công việc');
    }
  }

  async updateTask(id: number, taskData: TaskRequestDTO): Promise<Task> {
    try {
      return await this.taskRepository.updateTask(id, taskData);
    } catch (error) {
      console.error('Error updating task:', error);
      throw new Error('Không thể cập nhật công việc');
    }
  }

  async updateTaskStatus(id: number, statusData: TaskStatusUpdateDTO): Promise<Task> {
    try {
      return await this.taskRepository.updateTaskStatus(id, statusData);
    } catch (error) {
      console.error('Error updating task status:', error);
      throw new Error('Không thể cập nhật trạng thái công việc');
    }
  }

  async deleteTask(id: number): Promise<void> {
    try {
      await this.taskRepository.deleteTask(id);
    } catch (error) {
      console.error('Error deleting task:', error);
      throw new Error('Không thể xóa công việc');
    }
  }
}

export default TaskService;
