package com.adryano.TaskFlow.repository;

import com.adryano.TaskFlow.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByClerkUserId(String clerkUserId);
}