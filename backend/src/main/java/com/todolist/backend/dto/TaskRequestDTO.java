package com.todolist.backend.dto;

import com.todolist.backend.enums.TaskPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class TaskRequestDTO {
    
    @NotBlank(message = "Tên công việc không được để trống")
    @Size(max = 255, message = "Tên công việc không được vượt quá 255 ký tự")
    private String name;

    @NotNull(message = "Độ ưu tiên không được để trống")
    private TaskPriority priority;

    private String description;

    // Constructors
    public TaskRequestDTO() {}

    public TaskRequestDTO(String name, TaskPriority priority, String description) {
        this.name = name;
        this.priority = priority;
        this.description = description;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public TaskPriority getPriority() {
        return priority;
    }

    public void setPriority(TaskPriority priority) {
        this.priority = priority;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}

