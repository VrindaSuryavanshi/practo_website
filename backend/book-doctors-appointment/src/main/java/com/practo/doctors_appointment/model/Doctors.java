package com.practo.doctors_appointment.model;

public class Doctors {

    private Long id;

    private String name;
    private String specialization;
    private int experience;
    private String location;
    private int fee;
    private int ratingPercent;
    private boolean availableToday;
    private String imageUrl;

    public Doctors() {
    }

    public Doctors(boolean availableToday, String location, int experience, int fee, Long id, String imageUrl, String name, int ratingPercent, String specialization) {
        this.availableToday = availableToday;
        this.location = location;
        this.experience = experience;
        this.fee = fee;
        this.id = id;
        this.imageUrl = imageUrl;
        this.name = name;
        this.ratingPercent = ratingPercent;
        this.specialization = specialization;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public boolean isAvailableToday() {
        return availableToday;
    }

    public void setAvailableToday(boolean availableToday) {
        this.availableToday = availableToday;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public int getExperience() {
        return experience;
    }

    public void setExperience(int experience) {
        this.experience = experience;
    }

    public int getFee() {
        return fee;
    }

    public void setFee(int fee) {
        this.fee = fee;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getRatingPercent() {
        return ratingPercent;
    }

    public void setRatingPercent(int ratingPercent) {
        this.ratingPercent = ratingPercent;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }
}

