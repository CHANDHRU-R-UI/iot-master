package com.iotmaster.controller;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.model.Project;
import com.iotmaster.model.User;
import com.iotmaster.service.ComponentService;
import com.iotmaster.service.ProjectService;
import com.iotmaster.service.SavedComponentService;
import com.iotmaster.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
public class AdminApiController {

    private final UserService userService;
    private final ComponentService componentService;
    private final ProjectService projectService;
    private final SavedComponentService savedComponentService;

    public AdminApiController(
            UserService userService,
            ComponentService componentService,
            ProjectService projectService,
            SavedComponentService savedComponentService) {

        this.userService = userService;
        this.componentService = componentService;
        this.projectService = projectService;
        this.savedComponentService = savedComponentService;
    }

    // Check that the request is from an admin user
    private void requireAdmin(Long userId) {
        if (userId == null) {
            throw new RuntimeException("You must be logged in.");
        }

        Optional<User> found = userService.findById(userId);

        if (found.isEmpty()) {
            throw new RuntimeException("User account not found.");
        }

        if (found.get().getRole() != User.Role.ADMIN) {
            throw new RuntimeException("Access denied. Admin only.");
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<?> stats(
            @CookieValue(value = "userId", required = false) Long userId) {

        requireAdmin(userId);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userService.countAll());
        stats.put("totalComponents", componentService.count());
        stats.put("totalProjects", projectService.count());
        stats.put("totalSaved", savedComponentService.countAll());

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> users(
            @CookieValue(value = "userId", required = false) Long userId) {

        requireAdmin(userId);

        List<User> allUsers = userService.findAll();
        return ResponseEntity.ok(allUsers);
    }

    @PostMapping("/components")
    public ResponseEntity<IoTComponent> createComponent(
            @CookieValue(value = "userId", required = false) Long userId,
            @RequestBody IoTComponent component) {

        requireAdmin(userId);

        IoTComponent saved = componentService.save(component);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/components/{id}")
    public ResponseEntity<?> updateComponent(
            @CookieValue(value = "userId", required = false) Long userId,
            @PathVariable Long id,
            @RequestBody IoTComponent updated) {

        requireAdmin(userId);

        Optional<IoTComponent> existing = componentService.findById(id);

        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        updated.setId(id);
        IoTComponent saved = componentService.save(updated);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/components/{id}")
    public ResponseEntity<?> deleteComponent(
            @CookieValue(value = "userId", required = false) Long userId,
            @PathVariable Long id) {

        requireAdmin(userId);

        componentService.delete(id);

        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("message", "Component deleted successfully.");

        return ResponseEntity.ok(result);
    }

    @PostMapping("/projects")
    public ResponseEntity<Project> createProject(
            @CookieValue(value = "userId", required = false) Long userId,
            @RequestBody Project project) {

        requireAdmin(userId);

        Project saved = projectService.save(project);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<?> updateProject(
            @CookieValue(value = "userId", required = false) Long userId,
            @PathVariable Long id,
            @RequestBody Project updated) {

        requireAdmin(userId);

        Optional<Project> existing = projectService.findById(id);

        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        updated.setId(id);
        Project saved = projectService.save(updated);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<?> deleteProject(
            @CookieValue(value = "userId", required = false) Long userId,
            @PathVariable Long id) {

        requireAdmin(userId);

        projectService.delete(id);

        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("message", "Project deleted successfully.");

        return ResponseEntity.ok(result);
    }
}
