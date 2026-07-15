package com.rex.Preprex.service;

import com.rex.Preprex.model.DailySession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.util.List;

@Component
public class DailyNotificationJob {

    @Autowired
    private StudyPlanService planService;

    @Value("${telegram.bot.token}")
    private String botToken;

    @Value("${telegram.chat.id}")
    private String chatId;

    @Scheduled(cron = "0 0 8 * * *") // 8am every day
    public void sendDailyPlan() throws Exception {
        List<DailySession> plan = planService.generateTodaysPlan(4.0); // 4hrs default

        StringBuilder msg = new StringBuilder("📚 *Today's Study Plan*\n\n");
        for (DailySession s : plan) {
            msg.append("• ").append(s.getTopic().getName())
                    .append(" — ").append(s.getRecommendedHours()).append("h\n");
        }
        msg.append("\nGood luck! 💪");

        String url = "https://api.telegram.org/bot" + botToken +
                "/sendMessage?chat_id=" + chatId +
                "&text=" + URLEncoder.encode(msg.toString(), "UTF-8") +
                "&parse_mode=Markdown";

        HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
        conn.setRequestMethod("GET");
        conn.getResponseCode(); // fire and forget
    }
}