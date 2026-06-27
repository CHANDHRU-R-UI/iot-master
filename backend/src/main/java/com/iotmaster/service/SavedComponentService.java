package com.iotmaster.service;

import com.iotmaster.model.IoTComponent;
import com.iotmaster.model.SavedComponent;
import com.iotmaster.model.User;
import com.iotmaster.repository.SavedComponentRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SavedComponentService {

    private final SavedComponentRepository savedComponentRepository;

    public SavedComponentService(SavedComponentRepository savedComponentRepository) {
        this.savedComponentRepository = savedComponentRepository;
    }

    public List<SavedComponent> findByUser(User user)            { return savedComponentRepository.findByUser(user); }
    public boolean isSaved(User user, IoTComponent c)            { return savedComponentRepository.existsByUserAndComponent(user, c); }
    public long countByUser(User user)                           { return savedComponentRepository.countByUser(user); }
    public long countAll()                                       { return savedComponentRepository.count(); }

    public SavedComponent save(User user, IoTComponent component) {
        if (!isSaved(user, component)) {
            SavedComponent sc = new SavedComponent();
            sc.setUser(user);
            sc.setComponent(component);
            return savedComponentRepository.save(sc);
        }
        return savedComponentRepository.findByUserAndComponent(user, component).orElseThrow();
    }

    @Transactional
    public void remove(User user, IoTComponent component) {
        savedComponentRepository.deleteByUserAndComponent(user, component);
    }
}
