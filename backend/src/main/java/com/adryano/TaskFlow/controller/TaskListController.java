package com.adryano.TaskFlow.controller;

import com.adryano.TaskFlow.model.TaskList;
import com.adryano.TaskFlow.repository.TaskListRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasklists")
public class TaskListController {

    private final TaskListRepository repository;

    public TaskListController(TaskListRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<TaskList> listar() {
        return repository.findAll();
    }

    @PostMapping
    public TaskList criar(@RequestBody TaskList taskList) {
        return repository.save(taskList);
    }
}