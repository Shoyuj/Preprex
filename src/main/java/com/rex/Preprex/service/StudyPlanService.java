package com.rex.Preprex.service;

import com.rex.Preprex.model.DailySession;
import com.rex.Preprex.model.Topic;
import com.rex.Preprex.repository.DailySessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
@Service
public class StudyPlanService {

    @Autowired
    private GapEngineService gapEngine;

    @Autowired
    private DailySessionRepository sessionRepository;

    // Call this to generate today's plan
    public List<DailySession> generateTodaysPlan(double availableHours) {
        List<TopicPriority> priorities = gapEngine.calculatePriorities();
        double totalGap = priorities.stream().mapToDouble(TopicPriority::getGapScore).sum();

        List<DailySession> sessions = new ArrayList<>();
        LocalDate today = LocalDate.now();

        for (TopicPriority tp : priorities) {
            // Allocate hours proportional to gap score
            double share = tp.getGapScore() / totalGap;
            double hours = Math.round(share * availableHours * 2) / 2.0; // round to 0.5
            if (hours < 0.5) continue; // skip tiny allocations

            DailySession session = new DailySession();
            session.setTopic(tp.getTopic());
            session.setScheduledDate(today);
            session.setRecommendedHours(hours);
            session.setGapScore(tp.getGapScore());
            sessions.add(sessionRepository.save(session));
        }
        return sessions;
    }
}