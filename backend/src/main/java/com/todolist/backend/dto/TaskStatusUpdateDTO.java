package com.todolist.backend.dto;

import com.todolist.backend.enums.TaskStatus;
import jakarta.validation.constraints.NotNull;

public class TaskStatusUpdateDTO {
    
    @NotNull(message = "Trạng thái không được để trống")
    private TaskStatus status;

    // Constructors
    public TaskStatusUpdateDTO() {}

    public TaskStatusUpdateDTO(TaskStatus status) {
        this.status = status;
    }

    // Getters and Setters
    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }
}

