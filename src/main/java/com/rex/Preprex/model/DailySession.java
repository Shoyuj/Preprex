package com.rex.Preprex.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "daily_sessions")
public class DailySession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "topic_id")
    private Topic topic;

    private LocalDate scheduledDate;
    private double recommendedHours;
    private double gapScore;
    // getters + setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Topic getTopic() {
        return topic;
    }

    public void setTopic(Topic topic) {
        this.topic = topic;
    }

    public LocalDate getScheduledDate() {
        return scheduledDate;
    }

    public void setScheduledDate(LocalDate scheduledDate) {
        this.scheduledDate = scheduledDate;
    }

    public double getRecommendedHours() {
        return recommendedHours;
    }

    public void setRecommendedHours(double recommendedHours) {
        this.recommendedHours = recommendedHours;
    }

    public double getGapScore() {
        return gapScore;
    }

    public void setGapScore(double gapScore) {
        this.gapScore = gapScore;
    }
}