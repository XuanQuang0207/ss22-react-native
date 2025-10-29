// services/ServiceFactory.ts
import TaskService from './implementations/TaskService';
import { ITaskService } from './interfaces/ITaskService';
import TaskRepository from './repository/implementations/TaskRepository';

class ServiceFactory {
  private static instance: ServiceFactory;
  private taskService: ITaskService;

  private constructor() {
    // Khởi tạo repository
    const taskRepository = new TaskRepository();
    
    // Khởi tạo service với repository
    this.taskService = new TaskService(taskRepository);
  }

  public static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  public getTaskService(): ITaskService {
    return this.taskService;
  }
}

export default ServiceFactory;
