package com.rex.Preprex.service;

import com.rex.Preprex.model.Topic;
import com.rex.Preprex.model.UserRating;

public class TopicPriority {
    private Topic topic;
    private double gapScore;
    private UserRating rating;

    public TopicPriority(Topic topic, double gapScore, UserRating rating) {
        this.topic = topic;
        this.gapScore = gapScore;
        this.rating = rating;
    }

    public Topic getTopic() { return topic; }
    public double getGapScore() { return gapScore; }
    public UserRating getRating() { return rating; }
}