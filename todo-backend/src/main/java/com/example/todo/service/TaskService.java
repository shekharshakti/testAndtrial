package com.example.todo.service;

import com.example.todo.dto.TaskFilterRequest;
import com.example.todo.dto.TaskRequest;
import com.example.todo.dto.TaskResponse;
import com.example.todo.exception.ResourceNotFoundException;
import com.example.todo.exception.UnauthorizedAccessException;
import com.example.todo.model.Priority;
import com.example.todo.model.Task;
import com.example.todo.model.TaskStatus;
import com.example.todo.model.User;
import com.example.todo.repository.TaskRepository;
import com.example.todo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    /** Logical ordering: URGENT(0) > NORMAL(1) > DO_WHEN_TIME_ALLOWS(2) */
    private static final Map<Priority, Integer> PRIORITY_ORDER = Map.of(
            Priority.URGENT, 0,
            Priority.NORMAL, 1,
            Priority.DO_WHEN_TIME_ALLOWS, 2
    );

    /** Logical ordering: NOT_STARTED_YET(0) > IN_PROGRESS(1) > DONE(2) > MISSED_DEADLINE(3) */
    private static final Map<TaskStatus, Integer> STATUS_ORDER = Map.of(
            TaskStatus.NOT_STARTED_YET, 0,
            TaskStatus.IN_PROGRESS, 1,
            TaskStatus.DONE, 2,
            TaskStatus.MISSED_DEADLINE, 3
    );

    public TaskResponse createTask(TaskRequest request) {
        String userId = getAuthenticatedUserId();

        Task task = Task.builder()
                .userId(userId)
                .description(request.getDescription())
                .priority(request.getPriority())
                .status(request.getStatus() != null ? request.getStatus() : TaskStatus.NOT_STARTED_YET)
                .deadline(request.getDeadline())
                .createdAt(LocalDateTime.now())
                .build();

        Task saved = taskRepository.save(task);
        return mapToResponse(saved);
    }

    public List<TaskResponse> getAllTasksByUser(TaskFilterRequest filter) {
        String userId = getAuthenticatedUserId();

        List<Task> tasks = taskRepository.findTasksWithFilters(userId, filter);

        // Apply in-memory sorting for priority / status (custom logical order)
        String sortBy = filter.getSortBy();
        if ("priority".equalsIgnoreCase(sortBy)) {
            tasks = tasks.stream()
                    .sorted(Comparator.comparingInt(t -> PRIORITY_ORDER.getOrDefault(t.getPriority(), 99)))
                    .toList();
        } else if ("status".equalsIgnoreCase(sortBy)) {
            tasks = tasks.stream()
                    .sorted(Comparator.comparingInt(t -> STATUS_ORDER.getOrDefault(t.getStatus(), 99)))
                    .toList();
        }
        // "deadline" sorting is already handled in Mongo query; default is createdAt DESC

        return tasks.stream().map(this::mapToResponse).toList();
    }

    public TaskResponse updateTask(String taskId, TaskRequest request) {
        String userId = getAuthenticatedUserId();

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        if (!task.getUserId().equals(userId)) {
            throw new UnauthorizedAccessException("You are not authorized to update this task");
        }

        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
        task.setDeadline(request.getDeadline());

        Task updated = taskRepository.save(task);
        return mapToResponse(updated);
    }

    public void deleteTask(String taskId) {
        String userId = getAuthenticatedUserId();

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + taskId));

        if (!task.getUserId().equals(userId)) {
            throw new UnauthorizedAccessException("You are not authorized to delete this task");
        }

        taskRepository.delete(task);
    }

    // ──────────────── Helpers ────────────────

    private String getAuthenticatedUserId() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found with username: " + username));
        return user.getId();
    }

    private TaskResponse mapToResponse(Task task) {
        return TaskResponse.builder()
                .id(task.getId())
                .userId(task.getUserId())
                .description(task.getDescription())
                .priority(task.getPriority())
                .status(task.getStatus())
                .deadline(task.getDeadline())
                .createdAt(task.getCreatedAt())
                .build();
    }
}
