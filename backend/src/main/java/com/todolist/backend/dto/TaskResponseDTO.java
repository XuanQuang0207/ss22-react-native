package com.todolist.backend.dto;

import com.todolist.backend.enums.TaskPriority;
import com.todolist.backend.enums.TaskStatus;

public class TaskResponseDTO {
    
    private Long id;
    private String name;
    private TaskPriority priority;
    private TaskStatus status;
    private String description;

    // Constructors
    public TaskResponseDTO() {}

    public TaskResponseDTO(Long id, String name, TaskPriority priority, TaskStatus status, String description) {
        this.id = id;
        this.name = name;
        this.priority = priority;
        this.status = status;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}

