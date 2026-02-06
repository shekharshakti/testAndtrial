package com.example.todo.dto;

import com.example.todo.model.Priority;
import com.example.todo.model.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskFilterRequest {

    private String sortBy;              // priority | status | deadline
    private Priority filterPriority;
    private TaskStatus filterStatus;
    private LocalDate filterDeadlineBefore;
    private LocalDate filterDeadlineAfter;
}
