package com.rex.Preprex.service;

import com.rex.Preprex.model.Topic;
import com.rex.Preprex.model.UserRating;
import com.rex.Preprex.repository.TopicRepository;
import com.rex.Preprex.repository.UserRatingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class GapEngineService {

    @Autowired
    private TopicRepository topicRepository;

    @Autowired
    private UserRatingRepository ratingRepository;

    // Core formula:
    // gap = (required_level - current_level) * required_level * decayMultiplier
    // Higher required_level = more weight (companies care about it more)
    // decayMultiplier = grows if you haven't studied it in X days

    public List<TopicPriority> calculatePriorities() {
        List<Topic> topics = topicRepository.findAll();
        List<TopicPriority> priorities = new ArrayList<>();

        for (Topic topic : topics) {
            Optional<UserRating> ratingOpt = ratingRepository.findByTopicId(topic.getId());
            if (ratingOpt.isEmpty()) continue;
            UserRating rating = ratingOpt.get();

            int gap = topic.getRequiredLevel() - rating.getCurrentLevel();
            if (gap <= 0) continue; // already at required level

            double decayMultiplier = getDecayMultiplier(rating.getLastStudied());
            double gapScore = gap * topic.getRequiredLevel() * decayMultiplier;

            priorities.add(new TopicPriority(topic, gapScore, rating));
        }

        // Sort highest gap first
        priorities.sort((a, b) -> Double.compare(b.getGapScore(), a.getGapScore()));
        return priorities;
    }

    private double getDecayMultiplier(LocalDate lastStudied) {
        if (lastStudied == null) return 1.5; // never studied = boost
        long daysSince = ChronoUnit.DAYS.between(lastStudied, LocalDate.now());
        if (daysSince > 10) return 1.4;
        if (daysSince > 5)  return 1.2;
        return 1.0;
    }
}