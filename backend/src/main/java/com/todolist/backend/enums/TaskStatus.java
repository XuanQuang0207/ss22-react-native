package com.todolist.backend.enums;

public enum TaskStatus {
    PENDING("Đang chờ"),
    COMPLETED("Hoàn thành");

    private final String displayName;

    TaskStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}

