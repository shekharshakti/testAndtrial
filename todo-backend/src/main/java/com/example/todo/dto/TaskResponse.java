package com.example.todo.dto;

import com.example.todo.model.Priority;
import com.example.todo.model.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {

    private String id;
    private String userId;
    private String description;
    private Priority priority;
    private TaskStatus status;
    private LocalDateTime deadline;
    private LocalDateTime createdAt;
}
