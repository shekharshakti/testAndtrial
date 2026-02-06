package com.example.todo.repository;

import com.example.todo.dto.TaskFilterRequest;
import com.example.todo.model.Task;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalTime;
import java.util.List;

@Repository
@RequiredArgsConstructor
public class TaskRepositoryCustomImpl implements TaskRepositoryCustom {

    private final MongoTemplate mongoTemplate;

    @Override
    public List<Task> findTasksWithFilters(String userId, TaskFilterRequest filter) {
        Query query = new Query();

        // Always scope to the authenticated user
        query.addCriteria(Criteria.where("userId").is(userId));

        // ── Optional filters ──

        if (filter.getFilterPriority() != null) {
            query.addCriteria(Criteria.where("priority").is(filter.getFilterPriority()));
        }

        if (filter.getFilterStatus() != null) {
            query.addCriteria(Criteria.where("status").is(filter.getFilterStatus()));
        }

        if (filter.getFilterDeadlineBefore() != null) {
            query.addCriteria(Criteria.where("deadline")
                    .lte(filter.getFilterDeadlineBefore().atTime(LocalTime.MAX)));
        }

        if (filter.getFilterDeadlineAfter() != null) {
            query.addCriteria(Criteria.where("deadline")
                    .gte(filter.getFilterDeadlineAfter().atStartOfDay()));
        }

        // ── Sorting (deadline is the only field that maps directly in Mongo) ──
        if ("deadline".equalsIgnoreCase(filter.getSortBy())) {
            query.with(Sort.by(Sort.Direction.ASC, "deadline"));
        } else {
            // Default sort: newest first
            query.with(Sort.by(Sort.Direction.DESC, "createdAt"));
        }

        return mongoTemplate.find(query, Task.class);
    }
}
