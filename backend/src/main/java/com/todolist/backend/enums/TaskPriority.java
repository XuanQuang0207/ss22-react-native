package com.todolist.backend.enums;

public enum TaskPriority {
    HIGH("Cao"),
    MEDIUM("Trung bình"), 
    LOW("Thấp");

    private final String displayName;

    TaskPriority(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}

