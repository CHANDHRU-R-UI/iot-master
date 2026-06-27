package com.iotmaster.repository;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.model.SavedComponent;
import com.iotmaster.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SavedComponentRepository extends JpaRepository<SavedComponent, Long> {
    List<SavedComponent> findByUser(User user);
    Optional<SavedComponent> findByUserAndComponent(User user, IoTComponent component);
    boolean existsByUserAndComponent(User user, IoTComponent component);
    long countByUser(User user);
    void deleteByUserAndComponent(User user, IoTComponent component);
}
