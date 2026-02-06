package com.example.todo.controller;

import com.example.todo.dto.TaskFilterRequest;
import com.example.todo.dto.TaskRequest;
import com.example.todo.dto.TaskResponse;
import com.example.todo.model.Priority;
import com.example.todo.model.TaskStatus;
import com.example.todo.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Tasks", description = "APIs for managing tasks (requires JWT)")
public class TaskController {

    private final TaskService taskService;

    @Operation(summary = "Create a new task",
            description = "Creates a task for the currently authenticated user")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Task created successfully",
                    content = @Content(schema = @Schema(implementation = TaskResponse.class))),
            @ApiResponse(responseCode = "400", description = "Validation error"),
            @ApiResponse(responseCode = "401", description = "Unauthorized – missing or invalid JWT")
    })
    @PostMapping
    public ResponseEntity<TaskResponse> createTask(@Valid @RequestBody TaskRequest request) {
        TaskResponse response = taskService.createTask(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @Operation(summary = "Get all tasks for current user",
            description = "Returns tasks owned by the authenticated user with optional filtering and sorting")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Tasks retrieved successfully",
                    content = @Content(array = @ArraySchema(
                            schema = @Schema(implementation = TaskResponse.class)))),
            @ApiResponse(responseCode = "401", description = "Unauthorized – missing or invalid JWT")
    })
    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks(
            @Parameter(description = "Sort field", schema = @Schema(allowableValues = {"priority", "status", "deadline"}))
            @RequestParam(required = false) String sortBy,

            @Parameter(description = "Filter by priority")
            @RequestParam(required = false) Priority filterPriority,

            @Parameter(description = "Filter by status")
            @RequestParam(required = false) TaskStatus filterStatus,

            @Parameter(description = "Filter tasks with deadline before this date (yyyy-MM-dd)")
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate filterDeadlineBefore,

            @Parameter(description = "Filter tasks with deadline after this date (yyyy-MM-dd)")
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate filterDeadlineAfter
    ) {
        TaskFilterRequest filter = TaskFilterRequest.builder()
                .sortBy(sortBy)
                .filterPriority(filterPriority)
                .filterStatus(filterStatus)
                .filterDeadlineBefore(filterDeadlineBefore)
                .filterDeadlineAfter(filterDeadlineAfter)
                .build();

        List<TaskResponse> tasks = taskService.getAllTasksByUser(filter);
        return ResponseEntity.ok(tasks);
    }

    @Operation(summary = "Update a task",
            description = "Updates a task by ID. Only the task owner can perform this action.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Task updated successfully",
                    content = @Content(schema = @Schema(implementation = TaskResponse.class))),
            @ApiResponse(responseCode = "400", description = "Validation error"),
            @ApiResponse(responseCode = "401", description = "Unauthorized – missing or invalid JWT"),
            @ApiResponse(responseCode = "403", description = "Forbidden – not the task owner"),
            @ApiResponse(responseCode = "404", description = "Task not found")
    })
    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable String id,
                                                   @Valid @RequestBody TaskRequest request) {
        TaskResponse response = taskService.updateTask(id, request);
        return ResponseEntity.ok(response);
    }

    @Operation(summary = "Delete a task",
            description = "Deletes a task by ID. Only the task owner can perform this action.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Task deleted successfully"),
            @ApiResponse(responseCode = "401", description = "Unauthorized – missing or invalid JWT"),
            @ApiResponse(responseCode = "403", description = "Forbidden – not the task owner"),
            @ApiResponse(responseCode = "404", description = "Task not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTask(@PathVariable String id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok(Map.of("message", "Task deleted successfully"));
    }
}
