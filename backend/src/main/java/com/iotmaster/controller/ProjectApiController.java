package com.iotmaster.controller;

import com.iotmaster.model.Project;
import com.iotmaster.service.ProjectService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/projects")
public class ProjectApiController {

    private final ProjectService projectService;

    public ProjectApiController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // List all projects, with optional filters for search, category, difficulty
    @GetMapping
    public ResponseEntity<List<Project>> list(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String difficulty) {

        List<Project> result;

        if (search != null && !search.isBlank()) {
            result = projectService.search(search);
        } else if (category != null && !category.isBlank()) {
            result = projectService.findByCategory(category);
        } else {
            result = projectService.findAll();
        }

        // If difficulty filter is also applied, filter the list further
        if (difficulty != null && !difficulty.isBlank()) {
            result = result.stream()
                    .filter(p -> difficulty.equalsIgnoreCase(p.getDifficulty()))
                    .toList();
        }

        return ResponseEntity.ok(result);
    }

    // Get a single project by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        Optional<Project> found = projectService.findById(id);

        if (found.isPresent()) {
            return ResponseEntity.ok(found.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Get all available project categories
    @GetMapping("/categories")
    public ResponseEntity<List<String>> categories() {
        List<String> cats = projectService.getAllCategories();
        return ResponseEntity.ok(cats);
    }
}
