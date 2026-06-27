package com.iotmaster.service;

import com.iotmaster.model.Project;
import com.iotmaster.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> findAll()                  { return projectRepository.findAll(); }
    public Optional<Project> findById(Long id)      { return projectRepository.findById(id); }
    public List<Project> findByCategory(String cat) { return projectRepository.findByCategory(cat); }
    public List<String> getAllCategories()           { return projectRepository.findAllCategories(); }
    public Project save(Project p)                  { return projectRepository.save(p); }
    public void delete(Long id)                     { projectRepository.deleteById(id); }
    public long count()                             { return projectRepository.count(); }

    public List<Project> search(String query) {
        if (query == null || query.isBlank()) return findAll();
        return projectRepository.searchProjects(query.trim());
    }
}
