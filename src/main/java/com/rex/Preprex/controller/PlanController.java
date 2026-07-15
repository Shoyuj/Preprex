package com.rex.Preprex.controller;

import com.rex.Preprex.dto.AnalyzeRequest;
import com.rex.Preprex.dto.SetupRequest;
import com.rex.Preprex.model.DailySession;
import com.rex.Preprex.model.Topic;
import com.rex.Preprex.model.UserRating;
import com.rex.Preprex.repository.DailySessionRepository;
import com.rex.Preprex.repository.TopicRepository;
import com.rex.Preprex.repository.UserRatingRepository;
import com.rex.Preprex.service.AIAnalysisService;
import com.rex.Preprex.service.StudyPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // allows your JS frontend to call it
public class PlanController {

    @Autowired
    private TopicRepository topicRepo;
    @Autowired private UserRatingRepository ratingRepo;
    @Autowired private StudyPlanService planService;
    @Autowired private DailySessionRepository sessionRepo;

    // POST /api/setup
    // Body: [{ "topicName": "DSA - Trees", "category": "DSA", "requiredLevel": 4, "currentLevel": 2 }]
    @PostMapping("/setup")
    public ResponseEntity<?> setup(@RequestBody List<SetupRequest> requests) {
        for (SetupRequest req : requests) {
            Topic topic = new Topic();
            topic.setName(req.getTopicName());
            topic.setCategory(req.getCategory());
            topic.setRequiredLevel(req.getRequiredLevel());
            topic = topicRepo.save(topic);

            UserRating rating = new UserRating();
            rating.setTopic(topic);
            rating.setCurrentLevel(req.getCurrentLevel());
            rating.setRatedAt(LocalDateTime.now());
            ratingRepo.save(rating);
        }
        return ResponseEntity.ok("Setup complete");
    }

    // GET /api/today?hours=4
    @GetMapping("/today")
    public ResponseEntity<?> getToday(@RequestParam(defaultValue = "4") double hours) {
        List<DailySession> existing = sessionRepo.findByScheduledDate(LocalDate.now());
        if (!existing.isEmpty()) return ResponseEntity.ok(existing); // already generated today
        return ResponseEntity.ok(planService.generateTodaysPlan(hours));
    }

    // POST /api/complete/{sessionId}
    @PostMapping("/complete/{sessionId}")
    public ResponseEntity<?> markComplete(@PathVariable Long sessionId,
                                          @RequestParam(defaultValue = "1.0") double actualHours) {
        DailySession session = sessionRepo.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        // Boost the user's rating for this topic
        UserRating rating = ratingRepo.findByTopicId(session.getTopic().getId())
                .orElseThrow();
        rating.setLastStudied(LocalDate.now());

        // Nudge current level up slightly (max 5)
        int newLevel = Math.min(5, rating.getCurrentLevel() + 1);
        rating.setCurrentLevel(newLevel);
        ratingRepo.save(rating);

        return ResponseEntity.ok("Marked complete, level now " + newLevel);
    }

    // GET /api/progress
    @GetMapping("/progress")
    public ResponseEntity<?> getProgress() {
        List<Topic> topics = topicRepo.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (Topic t : topics) {
            ratingRepo.findByTopicId(t.getId()).ifPresent(r -> {
                Map<String, Object> row = new HashMap<>();
                row.put("topic", t.getName());
                row.put("category", t.getCategory());
                row.put("currentLevel", r.getCurrentLevel());
                row.put("requiredLevel", t.getRequiredLevel());
                row.put("gapPercent", (int)((double) r.getCurrentLevel() / t.getRequiredLevel() * 100));
                result.add(row);
            });
        }
        return ResponseEntity.ok(result);
    }

    @Autowired
    private AIAnalysisService aiAnalysisService;

    // POST /api/analyze
    @PostMapping("/analyze")
    public ResponseEntity<?> analyze(@RequestBody AnalyzeRequest request) {
        try {
            // Gemini analyzes JD and returns required levels per topic
            List<SetupRequest> analyzed = aiAnalysisService.analyzeJD(request);

            // Feed into existing setup flow
            for (SetupRequest req : analyzed) {
                Topic topic = new Topic();
                topic.setName(req.getTopicName());
                topic.setCategory(req.getCategory());
                topic.setRequiredLevel(req.getRequiredLevel());
                topic = topicRepo.save(topic);

                UserRating rating = new UserRating();
                rating.setTopic(topic);
                rating.setCurrentLevel(req.getCurrentLevel());
                rating.setRatedAt(java.time.LocalDateTime.now());
                ratingRepo.save(rating);
            }

            return ResponseEntity.ok(analyzed);

        } catch (Exception e) {
            return ResponseEntity.status(500).body("Analysis failed: " + e.getMessage());
        }
    }
}