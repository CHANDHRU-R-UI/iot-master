package com.iotmaster.controller;

import com.iotmaster.model.User;
import com.iotmaster.service.UserService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthApiController {

    private final UserService userService;

    public AuthApiController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestParam String email,
            @RequestParam String password,
            HttpServletResponse response) {

        try {
            User user = userService.login(email, password);

            // Store the user's ID in a cookie so we know who is logged in
            Cookie cookie = new Cookie("userId", String.valueOf(user.getId()));
            cookie.setPath("/");
            cookie.setHttpOnly(true);
            response.addCookie(cookie);

            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("message", "Login successful");

            return ResponseEntity.ok(result);

        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());

            return ResponseEntity.status(401).body(error);
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response) {
        // Clear the cookie by setting its max age to 0
        Cookie cookie = new Cookie("userId", "");
        cookie.setPath("/");
        cookie.setHttpOnly(true);
        cookie.setMaxAge(0);
        response.addCookie(cookie);

        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("message", "Logged out successfully");

        return ResponseEntity.ok(result);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String name            = body.get("name");
        String email           = body.get("email");
        String password        = body.get("password");
        String confirmPassword = body.get("confirmPassword");

        // Basic validation
        if (name == null || email == null || password == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "Name, email and password are required.");
            return ResponseEntity.badRequest().body(error);
        }

        if (!password.equals(confirmPassword)) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "Passwords do not match.");
            return ResponseEntity.badRequest().body(error);
        }

        try {
            User user = userService.registerUser(name, email, password);

            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("message", "Account created successfully! You can now log in.");
            result.put("userId", user.getId());

            return ResponseEntity.ok(result);

        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(
            @CookieValue(value = "userId", required = false) Long userId) {

        // No cookie means user is not logged in
        if (userId == null) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "You are not logged in.");
            return ResponseEntity.status(401).body(error);
        }

        Optional<User> found = userService.findById(userId);

        if (found.isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("success", false);
            error.put("message", "User account not found.");
            return ResponseEntity.status(401).body(error);
        }

        User user = found.get();

        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("id", user.getId());
        result.put("name", user.getName());
        result.put("email", user.getEmail());
        result.put("role", user.getRole().name());

        if (user.getCreatedAt() != null) {
            result.put("createdAt", user.getCreatedAt().toString());
        } else {
            result.put("createdAt", "");
        }

        return ResponseEntity.ok(result);
    }
}
