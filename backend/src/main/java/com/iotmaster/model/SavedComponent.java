package com.iotmaster.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "saved_components")
public class SavedComponent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "component_id", nullable = false)
    private IoTComponent component;

    @Column(name = "saved_at")
    private LocalDateTime savedAt = LocalDateTime.now();

    public SavedComponent() {}

    public SavedComponent(Long id, User user, IoTComponent component, LocalDateTime savedAt) {
        this.id = id; this.user = user; this.component = component; this.savedAt = savedAt;
    }

    public Long getId()                    { return id; }
    public void setId(Long id)             { this.id = id; }
    public User getUser()                  { return user; }
    public void setUser(User user)         { this.user = user; }
    public IoTComponent getComponent()     { return component; }
    public void setComponent(IoTComponent c){ this.component = c; }
    public LocalDateTime getSavedAt()      { return savedAt; }
    public void setSavedAt(LocalDateTime t) { this.savedAt = t; }
}
