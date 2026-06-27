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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardApiController {

    private final ComponentService componentService;
    private final ProjectService projectService;
    private final SavedComponentService savedComponentService;
    private final UserService userService;

    public DashboardApiController(
            ComponentService componentService,
            ProjectService projectService,
            SavedComponentService savedComponentService,
            UserService userService) {

        this.componentService = componentService;
        this.projectService = projectService;
        this.savedComponentService = savedComponentService;
        this.userService = userService;
    }

    @GetMapping("/stats")
    public ResponseEntity<?> stats(
            @CookieValue(value = "userId", required = false) Long userId) {

        // User must be logged in
        if (userId == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "You are not logged in.");
            return ResponseEntity.status(401).body(error);
        }

        Optional<User> found = userService.findById(userId);
        if (found.isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "User account not found.");
            return ResponseEntity.status(401).body(error);
        }

        User user = found.get();

        // Get recent components (latest 6)
        List<IoTComponent> allComponents = componentService.findAll();
        List<IoTComponent> recentComponents = allComponents.stream()
                .limit(6)
                .toList();

        // Get recent projects (latest 4)
        List<Project> allProjects = projectService.findAll();
        List<Project> recentProjects = allProjects.stream()
                .limit(4)
                .toList();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalComponents", componentService.count());
        stats.put("totalProjects", projectService.count());
        stats.put("savedComponents", savedComponentService.countByUser(user));
        stats.put("recentComponents", recentComponents);
        stats.put("recentProjects", recentProjects);

        return ResponseEntity.ok(stats);
    }
}
