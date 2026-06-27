package com.iotmaster.controller;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.service.ComponentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/components")
public class ComponentApiController {

    private final ComponentService componentService;

    public ComponentApiController(ComponentService componentService) {
        this.componentService = componentService;
    }

    // Get all components, or filter by search query / category
    @GetMapping
    public ResponseEntity<List<IoTComponent>> list(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category) {

        List<IoTComponent> result;

        if (search != null && !search.isBlank()) {
            result = componentService.search(search);
        } else if (category != null && !category.isBlank()) {
            result = componentService.findByCategory(category);
        } else {
            result = componentService.findAll();
        }

        return ResponseEntity.ok(result);
    }

    // Get a single component by its ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        Optional<IoTComponent> found = componentService.findById(id);

        if (found.isPresent()) {
            return ResponseEntity.ok(found.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Get the list of all available categories
    @GetMapping("/categories")
    public ResponseEntity<List<String>> categories() {
        List<String> cats = componentService.getAllCategories();
        return ResponseEntity.ok(cats);
    }
}
