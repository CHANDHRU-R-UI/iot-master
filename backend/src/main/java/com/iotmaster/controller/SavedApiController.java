package com.iotmaster.controller;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.model.User;
import com.iotmaster.service.ComponentService;
import com.iotmaster.service.SavedComponentService;
import com.iotmaster.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/saved")
public class SavedApiController {

    private final SavedComponentService savedComponentService;
    private final ComponentService componentService;
    private final UserService userService;

    public SavedApiController(
            SavedComponentService savedComponentService,
            ComponentService componentService,
            UserService userService) {

        this.savedComponentService = savedComponentService;
        this.componentService = componentService;
        this.userService = userService;
    }

    // Helper: get the logged-in user or throw an error
    private User requireUser(Long userId) {
        if (userId == null) {
            throw new RuntimeException("You must be logged in.");
        }

        Optional<User> found = userService.findById(userId);

        if (found.isEmpty()) {
            throw new RuntimeException("User account not found.");
        }

        return found.get();
    }

    // Get all components saved by the current user
    @GetMapping
    public ResponseEntity<?> getSaved(
            @CookieValue(value = "userId", required = false) Long userId) {

        try {
            User user = requireUser(userId);
            List<?> saved = savedComponentService.findByUser(user);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(401).body(error);
        }
    }

    // Save or unsave a component (toggle)
    @PostMapping("/{componentId}/toggle")
    public ResponseEntity<?> toggle(
            @PathVariable Long componentId,
            @CookieValue(value = "userId", required = false) Long userId) {

        try {
            User user = requireUser(userId);

            Optional<IoTComponent> found = componentService.findById(componentId);
            if (found.isEmpty()) {
                throw new RuntimeException("Component not found.");
            }

            IoTComponent component = found.get();
            Map<String, Object> result = new HashMap<>();

            if (savedComponentService.isSaved(user, component)) {
                savedComponentService.remove(user, component);
                result.put("success", true);
                result.put("saved", false);
                result.put("message", "Removed from saved list.");
            } else {
                savedComponentService.save(user, component);
                result.put("success", true);
                result.put("saved", true);
                result.put("message", "Saved successfully.");
            }

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(401).body(error);
        }
    }

    // Check if a specific component is saved by the current user
    @GetMapping("/{componentId}/status")
    public ResponseEntity<?> status(
            @PathVariable Long componentId,
            @CookieValue(value = "userId", required = false) Long userId) {

        try {
            User user = requireUser(userId);

            Optional<IoTComponent> found = componentService.findById(componentId);
            if (found.isEmpty()) {
                throw new RuntimeException("Component not found.");
            }

            boolean isSaved = savedComponentService.isSaved(user, found.get());

            Map<String, Object> result = new HashMap<>();
            result.put("saved", isSaved);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(401).body(error);
        }
    }
}
