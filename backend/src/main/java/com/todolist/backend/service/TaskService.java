package com.todolist.backend.service;

import com.todolist.backend.dto.TaskRequestDTO;
import com.todolist.backend.dto.TaskResponseDTO;
import com.todolist.backend.dto.TaskStatusUpdateDTO;
import com.todolist.backend.entity.Task;
import com.todolist.backend.enums.TaskStatus;
import com.todolist.backend.exception.TaskNotFoundException;
import com.todolist.backend.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    // Chuyển đổi Entity sang DTO
    private TaskResponseDTO convertToDTO(Task task) {
        return new TaskResponseDTO(
            task.getId(),
            task.getName(),
            task.getPriority(),
            task.getStatus(),
            task.getDescription()
        );
    }

    // Chuyển đổi DTO sang Entity
    private Task convertToEntity(TaskRequestDTO dto) {
        Task task = new Task();
        task.setName(dto.getName());
        task.setPriority(dto.getPriority());
        task.setDescription(dto.getDescription());
        task.setStatus(TaskStatus.PENDING); // Mặc định là PENDING
        return task;
    }

    // Tạo task mới
    public TaskResponseDTO createTask(TaskRequestDTO taskRequestDTO) {
        Task task = convertToEntity(taskRequestDTO);
        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }

    // Lấy tất cả tasks
    @Transactional(readOnly = true)
    public List<TaskResponseDTO> getAllTasks() {
        return taskRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    // Lấy task theo ID
    @Transactional(readOnly = true)
    public TaskResponseDTO getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Không tìm thấy công việc với ID: " + id));
        return convertToDTO(task);
    }

    // Cập nhật task
    public TaskResponseDTO updateTask(Long id, TaskRequestDTO taskRequestDTO) {
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Không tìm thấy công việc với ID: " + id));

        existingTask.setName(taskRequestDTO.getName());
        existingTask.setPriority(taskRequestDTO.getPriority());
        existingTask.setDescription(taskRequestDTO.getDescription());

        Task updatedTask = taskRepository.save(existingTask);
        return convertToDTO(updatedTask);
    }

    // Cập nhật chỉ status của task
    public TaskResponseDTO updateTaskStatus(Long id, TaskStatusUpdateDTO statusUpdateDTO) {
        Task existingTask = taskRepository.findById(id)
                .orElseThrow(() -> new TaskNotFoundException("Không tìm thấy công việc với ID: " + id));

        existingTask.setStatus(statusUpdateDTO.getStatus());
        Task updatedTask = taskRepository.save(existingTask);
        return convertToDTO(updatedTask);
    }

    // Xóa task
    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) {
            throw new TaskNotFoundException("Không tìm thấy công việc với ID: " + id);
        }
        taskRepository.deleteById(id);
    }
}

