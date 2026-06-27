package com.iotmaster.service;

import com.iotmaster.model.User;
import com.iotmaster.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User login(String email, String password) {
        Optional<User> found = userRepository.findByEmail(email);

        if (found.isEmpty()) {
            throw new RuntimeException("No account found with this email.");
        }

        User user = found.get();

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Incorrect password. Please try again.");
        }

        return user;
    }

    public User registerUser(String name, String email, String password) {
        boolean alreadyExists = userRepository.existsByEmail(email);

        if (alreadyExists) {
            throw new RuntimeException("An account with this email already exists.");
        }

        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password);

        // Automatically assign ADMIN role if email contains "admin"
        if (email.toLowerCase().contains("admin")) {
            user.setRole(User.Role.ADMIN);
        } else {
            user.setRole(User.Role.USER);
        }

        return userRepository.save(user);
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public long countAll() {
        return userRepository.count();
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }
}
