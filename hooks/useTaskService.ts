// hooks/useTaskService.ts
import { useCallback } from 'react';
import ServiceFactory from '../services/ServiceFactory';
import { Task, TaskRequestDTO, TaskStatusUpdateDTO } from '../types';

export const useTaskService = () => {
  const taskService = ServiceFactory.getInstance().getTaskService();

  const createTask = useCallback(async (taskData: TaskRequestDTO): Promise<Task> => {
    return await taskService.createTask(taskData);
  }, [taskService]);

  const getAllTasks = useCallback(async (): Promise<Task[]> => {
    return await taskService.getAllTasks();
  }, [taskService]);

  const getTaskById = useCallback(async (id: number): Promise<Task> => {
    return await taskService.getTaskById(id);
  }, [taskService]);

  const updateTask = useCallback(async (id: number, taskData: TaskRequestDTO): Promise<Task> => {
    return await taskService.updateTask(id, taskData);
  }, [taskService]);

  const updateTaskStatus = useCallback(async (id: number, statusData: TaskStatusUpdateDTO): Promise<Task> => {
    return await taskService.updateTaskStatus(id, statusData);
  }, [taskService]);

  const deleteTask = useCallback(async (id: number): Promise<void> => {
    return await taskService.deleteTask(id);
  }, [taskService]);

  return {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    updateTaskStatus,
    deleteTask,
  };
};
