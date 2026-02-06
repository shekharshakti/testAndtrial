package com.example.todo.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "tasks")
public class Task {

    @Id
    private String id;

    @Indexed
    private String userId;

    private String description;

    @Builder.Default
    private Priority priority = Priority.NORMAL;

    @Builder.Default
    private TaskStatus status = TaskStatus.NOT_STARTED_YET;

    private LocalDateTime deadline;

    @CreatedDate
    private LocalDateTime createdAt;
}
