package com.todolist.backend.controller;

import com.todolist.backend.dto.TaskRequestDTO;
import com.todolist.backend.dto.TaskResponseDTO;
import com.todolist.backend.dto.TaskStatusUpdateDTO;
import com.todolist.backend.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/tasks")
@CrossOrigin(origins = "*") // Cho phép CORS từ mobile app
public class TaskController {

    @Autowired
    private TaskService taskService;

    // POST /api/v1/tasks - Tạo task mới
    @PostMapping
    public ResponseEntity<TaskResponseDTO> createTask(@Valid @RequestBody TaskRequestDTO taskRequestDTO) {
        TaskResponseDTO createdTask = taskService.createTask(taskRequestDTO);
        return new ResponseEntity<>(createdTask, HttpStatus.CREATED);
    }

    // GET /api/v1/tasks - Lấy tất cả tasks
    @GetMapping
    public ResponseEntity<List<TaskResponseDTO>> getAllTasks() {
        List<TaskResponseDTO> tasks = taskService.getAllTasks();
        return new ResponseEntity<>(tasks, HttpStatus.OK);
    }

    // GET /api/v1/tasks/{id} - Lấy task theo ID
    @GetMapping("/{id}")
    public ResponseEntity<TaskResponseDTO> getTaskById(@PathVariable Long id) {
        TaskResponseDTO task = taskService.getTaskById(id);
        return new ResponseEntity<>(task, HttpStatus.OK);
    }

    // PUT /api/v1/tasks/{id} - Cập nhật task
    @PutMapping("/{id}")
    public ResponseEntity<TaskResponseDTO> updateTask(
            @PathVariable Long id, 
            @Valid @RequestBody TaskRequestDTO taskRequestDTO) {
        TaskResponseDTO updatedTask = taskService.updateTask(id, taskRequestDTO);
        return new ResponseEntity<>(updatedTask, HttpStatus.OK);
    }

    // PATCH /api/v1/tasks/{id}/status - Cập nhật chỉ status
    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskResponseDTO> updateTaskStatus(
            @PathVariable Long id, 
            @Valid @RequestBody TaskStatusUpdateDTO statusUpdateDTO) {
        TaskResponseDTO updatedTask = taskService.updateTaskStatus(id, statusUpdateDTO);
        return new ResponseEntity<>(updatedTask, HttpStatus.OK);
    }

    // DELETE /api/v1/tasks/{id} - Xóa task
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return new ResponseEntity<>(Map.of("message", "Xóa công việc thành công"), HttpStatus.OK);
    }
}

