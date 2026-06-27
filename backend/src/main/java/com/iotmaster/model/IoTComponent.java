package com.iotmaster.model;

import jakarta.persistence.*;

@Entity
@Table(name = "iot_components")
public class IoTComponent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "youtube_url")
    private String youtubeUrl;

    @Column(name = "purchase_url")
    private String purchaseUrl;

    @Column(columnDefinition = "TEXT")
    private String specifications;

    @Column(name = "working_principle", columnDefinition = "TEXT")
    private String workingPrinciple;

    @Column(columnDefinition = "TEXT")
    private String applications;

    @Column(name = "difficulty_level")
    private String difficultyLevel;

    @Column(name = "wiring_info", columnDefinition = "TEXT")
    private String wiringInfo;

    @Column(name = "usage_instructions", columnDefinition = "TEXT")
    private String usageInstructions;

    @Column(name = "operating_voltage")
    private String operatingVoltage;

    @Column(name = "interface_type")
    private String interfaceType;

    public IoTComponent() {}

    public Long getId()                        { return id; }
    public void setId(Long id)                 { this.id = id; }
    public String getName()                    { return name; }
    public void setName(String name)           { this.name = name; }
    public String getCategory()                { return category; }
    public void setCategory(String category)   { this.category = category; }
    public String getDescription()             { return description; }
    public void setDescription(String d)       { this.description = d; }
    public String getImageUrl()                { return imageUrl; }
    public void setImageUrl(String url)        { this.imageUrl = url; }
    public String getYoutubeUrl()              { return youtubeUrl; }
    public void setYoutubeUrl(String url)      { this.youtubeUrl = url; }
    public String getPurchaseUrl()             { return purchaseUrl; }
    public void setPurchaseUrl(String url)     { this.purchaseUrl = url; }
    public String getSpecifications()          { return specifications; }
    public void setSpecifications(String s)    { this.specifications = s; }
    public String getWorkingPrinciple()        { return workingPrinciple; }
    public void setWorkingPrinciple(String wp) { this.workingPrinciple = wp; }
    public String getApplications()            { return applications; }
    public void setApplications(String a)      { this.applications = a; }
    public String getDifficultyLevel()         { return difficultyLevel; }
    public void setDifficultyLevel(String dl)  { this.difficultyLevel = dl; }
    public String getWiringInfo()              { return wiringInfo; }
    public void setWiringInfo(String wi)       { this.wiringInfo = wi; }
    public String getUsageInstructions()       { return usageInstructions; }
    public void setUsageInstructions(String ui){ this.usageInstructions = ui; }
    public String getOperatingVoltage()        { return operatingVoltage; }
    public void setOperatingVoltage(String ov) { this.operatingVoltage = ov; }
    public String getInterfaceType()           { return interfaceType; }
    public void setInterfaceType(String it)    { this.interfaceType = it; }
}
