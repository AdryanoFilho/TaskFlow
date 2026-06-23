package com.adryano.TaskFlow.controller;

import com.adryano.TaskFlow.model.Task;
import com.adryano.TaskFlow.repository.TaskRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.List;

@RestController
@RequestMapping("/tasks")
public class TaskController {

    private final TaskRepository repository;

    public TaskController(TaskRepository repository) {
        this.repository = repository;
    }

    @GetMapping
public List<Task> listar(@RequestParam String clerkUserId) {
    return repository.findByClerkUserId(clerkUserId);
}

    @PostMapping
    public Task criar(@RequestBody Task task) {
        if (task.getStatus() == null || task.getStatus().isBlank()) {
            task.setStatus("A Fazer");
        }

        return repository.save(task);
    }

    @PutMapping("/{id}")
    public Task atualizar(@PathVariable Long id, @RequestBody Task taskAtualizada) {
        return repository.findById(id).map(task -> {
            task.setTitle(taskAtualizada.getTitle());
            task.setDescription(taskAtualizada.getDescription());
            task.setCompleted(taskAtualizada.getCompleted());
            task.setPriority(taskAtualizada.getPriority());
            task.setStatus(taskAtualizada.getStatus());

            return repository.save(task);
        }).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        repository.deleteById(id);
    }
}