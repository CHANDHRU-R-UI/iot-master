package com.iotmaster.model;

import jakarta.persistence.*;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String difficulty;

    @Column(name = "estimated_cost")
    private String estimatedCost;

    @Column(name = "estimated_time")
    private String estimatedTime;

    @Column(name = "image_url")
    private String imageUrl;

    private String category;

    @Column(columnDefinition = "TEXT")
    private String objective;

    @Column(name = "components_required", columnDefinition = "TEXT")
    private String componentsRequired;

    @Column(name = "circuit_diagram_url")
    private String circuitDiagramUrl;

    @Column(name = "source_code", columnDefinition = "LONGTEXT")
    private String sourceCode;

    @Column(name = "youtube_url")
    private String youtubeUrl;

    @Column(name = "expected_output", columnDefinition = "TEXT")
    private String expectedOutput;

    @Column(name = "step_by_step", columnDefinition = "LONGTEXT")
    private String stepByStep;

    public Project() {}

    public Long getId()                           { return id; }
    public void setId(Long id)                    { this.id = id; }
    public String getName()                       { return name; }
    public void setName(String name)              { this.name = name; }
    public String getDescription()                { return description; }
    public void setDescription(String d)          { this.description = d; }
    public String getDifficulty()                 { return difficulty; }
    public void setDifficulty(String difficulty)  { this.difficulty = difficulty; }
    public String getEstimatedCost()              { return estimatedCost; }
    public void setEstimatedCost(String ec)       { this.estimatedCost = ec; }
    public String getEstimatedTime()              { return estimatedTime; }
    public void setEstimatedTime(String et)       { this.estimatedTime = et; }
    public String getImageUrl()                   { return imageUrl; }
    public void setImageUrl(String url)           { this.imageUrl = url; }
    public String getCategory()                   { return category; }
    public void setCategory(String category)      { this.category = category; }
    public String getObjective()                  { return objective; }
    public void setObjective(String obj)          { this.objective = obj; }
    public String getComponentsRequired()         { return componentsRequired; }
    public void setComponentsRequired(String cr)  { this.componentsRequired = cr; }
    public String getCircuitDiagramUrl()          { return circuitDiagramUrl; }
    public void setCircuitDiagramUrl(String url)  { this.circuitDiagramUrl = url; }
    public String getSourceCode()                 { return sourceCode; }
    public void setSourceCode(String sc)          { this.sourceCode = sc; }
    public String getYoutubeUrl()                 { return youtubeUrl; }
    public void setYoutubeUrl(String url)         { this.youtubeUrl = url; }
    public String getExpectedOutput()             { return expectedOutput; }
    public void setExpectedOutput(String eo)      { this.expectedOutput = eo; }
    public String getStepByStep()                 { return stepByStep; }
    public void setStepByStep(String sbs)         { this.stepByStep = sbs; }
}
