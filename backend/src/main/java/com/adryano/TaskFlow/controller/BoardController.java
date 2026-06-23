package com.adryano.TaskFlow.controller;

import com.adryano.TaskFlow.model.Board;
import com.adryano.TaskFlow.repository.BoardRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/boards")
public class BoardController {

    private final BoardRepository repository;

    public BoardController(BoardRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Board> listarBoards() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Board buscarBoard(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PostMapping
    public Board criarBoard(@RequestBody Board board) {
        return repository.save(board);
    }

    @PutMapping("/{id}")
    public Board atualizarBoard(
            @PathVariable Long id,
            @RequestBody Board boardAtualizado) {

        return repository.findById(id).map(board -> {
            board.setTitle(boardAtualizado.getTitle());
            board.setDescription(boardAtualizado.getDescription());

            return repository.save(board);
        }).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deletarBoard(@PathVariable Long id) {
        repository.deleteById(id);
    }
}