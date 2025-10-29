// utils/TaskUtils.ts
import { TaskPriority, TaskStatus } from '../types';

export const getPriorityDisplayName = (priority: TaskPriority): string => {
  switch (priority) {
    case TaskPriority.HIGH:
      return 'Cao';
    case TaskPriority.MEDIUM:
      return 'Trung bình';
    case TaskPriority.LOW:
      return 'Thấp';
    default:
      return priority;
  }
};

export const getStatusDisplayName = (status: TaskStatus): string => {
  switch (status) {
    case TaskStatus.PENDING:
      return 'Đang chờ';
    case TaskStatus.COMPLETED:
      return 'Hoàn thành';
    default:
      return status;
  }
};

export const getPriorityColor = (priority: TaskPriority): string => {
  switch (priority) {
    case TaskPriority.HIGH:
      return '#FF3B30';
    case TaskPriority.MEDIUM:
      return '#FF9500';
    case TaskPriority.LOW:
      return '#34C759';
    default:
      return '#8E8E93';
  }
};

export const getStatusColor = (status: TaskStatus): string => {
  switch (status) {
    case TaskStatus.COMPLETED:
      return 'green';
    case TaskStatus.PENDING:
      return 'orange';
    default:
      return '#8E8E93';
  }
};

