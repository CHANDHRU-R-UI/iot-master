package com.iotmaster.service;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.repository.ComponentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ComponentService {

    private final ComponentRepository componentRepository;

    public ComponentService(ComponentRepository componentRepository) {
        this.componentRepository = componentRepository;
    }

    public List<IoTComponent> findAll()                   { return componentRepository.findAll(); }
    public Optional<IoTComponent> findById(Long id)       { return componentRepository.findById(id); }
    public List<IoTComponent> findByCategory(String cat)  { return componentRepository.findByCategory(cat); }
    public List<String> getAllCategories()                 { return componentRepository.findAllCategories(); }
    public IoTComponent save(IoTComponent c)              { return componentRepository.save(c); }
    public void delete(Long id)                           { componentRepository.deleteById(id); }
    public long count()                                   { return componentRepository.count(); }

    public List<IoTComponent> search(String query) {
        if (query == null || query.isBlank()) return findAll();
        return componentRepository.searchComponents(query.trim());
    }
}
