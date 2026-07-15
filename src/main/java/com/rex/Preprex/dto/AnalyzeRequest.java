package com.rex.Preprex.dto;

import java.util.List;

public class AnalyzeRequest {
    private String jobDescription;
    private List<SelfRating> selfRatings;

    public static class SelfRating {
        private String topicName;
        private String category;
        private int currentLevel;

        public String getTopicName() { return topicName; }
        public void setTopicName(String topicName) { this.topicName = topicName; }
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public int getCurrentLevel() { return currentLevel; }
        public void setCurrentLevel(int currentLevel) { this.currentLevel = currentLevel; }
    }

    public String getJobDescription() { return jobDescription; }
    public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }
    public List<SelfRating> getSelfRatings() { return selfRatings; }
    public void setSelfRatings(List<SelfRating> selfRatings) { this.selfRatings = selfRatings; }
}