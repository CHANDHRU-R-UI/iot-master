package com.iotmaster.repository;

import com.iotmaster.model.IoTComponent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComponentRepository extends JpaRepository<IoTComponent, Long> {
    List<IoTComponent> findByCategory(String category);
    List<IoTComponent> findByNameContainingIgnoreCase(String name);
    List<IoTComponent> findByDifficultyLevel(String difficultyLevel);

    @Query("SELECT DISTINCT c.category FROM IoTComponent c ORDER BY c.category")
    List<String> findAllCategories();

    @Query("SELECT c FROM IoTComponent c WHERE " +
           "LOWER(c.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.category) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.description) LIKE LOWER(CONCAT('%', :query, '%'))")
    List<IoTComponent> searchComponents(@Param("query") String query);
}
