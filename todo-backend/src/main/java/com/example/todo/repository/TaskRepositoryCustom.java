package com.example.todo.repository;

import com.example.todo.dto.TaskFilterRequest;
import com.example.todo.model.Task;

import java.util.List;

public interface TaskRepositoryCustom {

    List<Task> findTasksWithFilters(String userId, TaskFilterRequest filter);
}
