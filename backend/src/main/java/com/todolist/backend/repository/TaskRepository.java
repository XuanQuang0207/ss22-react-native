package com.todolist.backend.repository;

import com.todolist.backend.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    
    // Tìm tất cả tasks theo status
    List<Task> findByStatus(com.todolist.backend.enums.TaskStatus status);
    
    // Tìm tất cả tasks theo priority
    List<Task> findByPriority(com.todolist.backend.enums.TaskPriority priority);
    
    // Tìm tasks theo tên (case insensitive)
    List<Task> findByNameContainingIgnoreCase(String name);
}

