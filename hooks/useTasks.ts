// hooks/useTasks.ts
import { useCallback, useEffect, useState } from 'react';
import { Task, TaskRequestDTO, TaskStatus, TaskStatusUpdateDTO } from '../types';
import { useTaskService } from './useTaskService';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const taskService = useTaskService();

  // Load tasks từ API
  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await taskService.getAllTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi tải danh sách công việc');
    } finally {
      setLoading(false);
    }
  }, [taskService]);

  // Tạo task mới
  const createTask = useCallback(async (taskData: TaskRequestDTO): Promise<Task | null> => {
    try {
      setError(null);
      const newTask = await taskService.createTask(taskData);
      setTasks(prev => [...prev, newTask]);
      return newTask;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi tạo công việc');
      return null;
    }
  }, [taskService]);

  // Cập nhật task
  const updateTask = useCallback(async (id: number, taskData: TaskRequestDTO): Promise<Task | null> => {
    try {
      setError(null);
      const updatedTask = await taskService.updateTask(id, taskData);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi cập nhật công việc');
      return null;
    }
  }, [taskService]);

  // Cập nhật status của task
  const updateTaskStatus = useCallback(async (id: number, status: TaskStatus): Promise<Task | null> => {
    try {
      setError(null);
      const statusData: TaskStatusUpdateDTO = { status };
      const updatedTask = await taskService.updateTaskStatus(id, statusData);
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
      return updatedTask;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi cập nhật trạng thái công việc');
      return null;
    }
  }, [taskService]);

  // Xóa task
  const deleteTask = useCallback(async (id: number): Promise<boolean> => {
    try {
      setError(null);
      await taskService.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi xóa công việc');
      return false;
    }
  }, [taskService]);

  // Load tasks khi component mount
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return {
    tasks,
    loading,
    error,
    loadTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  };
};
