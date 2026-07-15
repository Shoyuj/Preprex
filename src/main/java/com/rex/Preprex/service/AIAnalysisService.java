package com.rex.Preprex.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.rex.Preprex.dto.AnalyzeRequest;
import com.rex.Preprex.dto.SetupRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class AIAnalysisService {

    @Value("${openrouter.api.key}")
    private String apiKey;

    private static final String API_URL = "https://openrouter.ai/api/v1/chat/completions";

    private static final List<String> MODELS = List.of(
            "openrouter/auto",
            "qwen/qwen3-235b-a22b:free",
            "deepseek/deepseek-r1-0528:free",
            "meta-llama/llama-3.3-70b-instruct:free"
    );

    private final ObjectMapper mapper = new ObjectMapper();
    private final HttpClient client = HttpClient.newHttpClient();

    public List<SetupRequest> analyzeJD(AnalyzeRequest request) throws Exception {

        String prompt = buildPrompt(request);

        Exception lastException = null;

        for (String model : MODELS) {

            try {

                String requestBody = mapper.writeValueAsString(Map.of(
                        "model", model,
                        "messages", List.of(
                                Map.of(
                                        "role", "system",
                                        "content", """
                                                You are a placement preparation expert.

                                                Respond ONLY with a valid JSON array.
                                                Do not use markdown.
                                                Do not wrap the response in ```json.
                                                Do not explain anything.
                                                """
                                ),
                                Map.of(
                                        "role", "user",
                                        "content", prompt
                                )
                        ),
                        "temperature", 0.3
                ));

                HttpRequest httpRequest = HttpRequest.newBuilder()
                        .uri(URI.create(API_URL))
                        .header("Authorization", "Bearer " + apiKey)
                        .header("Content-Type", "application/json")
                        .header("HTTP-Referer", "http://localhost:8080")
                        .header("X-Title", "PrepRex")
                        .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                        .build();

                HttpResponse<String> response =
                        client.send(httpRequest, HttpResponse.BodyHandlers.ofString());

                if (response.statusCode() != 200) {
                    System.out.println("Model failed: " + model);
                    System.out.println(response.body());
                    continue;
                }

                JsonNode root = mapper.readTree(response.body());

                if (!root.has("choices")) {
                    continue;
                }

                String content = root.path("choices")
                        .get(0)
                        .path("message")
                        .path("content")
                        .asText()
                        .trim();

                content = content
                        .replace("```json", "")
                        .replace("```", "")
                        .trim();

                int start = content.indexOf("[");
                int end = content.lastIndexOf("]");

                if (start == -1 || end == -1) {
                    throw new RuntimeException("Invalid JSON:\n" + content);
                }

                String json = content.substring(start, end + 1);

                JsonNode topics = mapper.readTree(json);

                List<SetupRequest> result = new ArrayList<>();

                for (JsonNode topic : topics) {

                    SetupRequest sr = new SetupRequest();

                    sr.setTopicName(topic.path("topicName").asText());
                    sr.setCategory(topic.path("category").asText());
                    sr.setCurrentLevel(topic.path("currentLevel").asInt());
                    sr.setRequiredLevel(topic.path("requiredLevel").asInt());

                    result.add(sr);
                }

                System.out.println("Using model: " + model);
                return result;

            } catch (Exception e) {
                lastException = e;
                System.out.println("Model " + model + " failed.");
            }
        }

        throw new RuntimeException(
                "All OpenRouter models failed.",
                lastException
        );
    }

    private String buildPrompt(AnalyzeRequest request) {

        StringBuilder sb = new StringBuilder();

        sb.append("""
                Analyze the following Job Description and the candidate's self-ratings.

                For each skill, determine the required level (1-5).

                Use the candidate's currentLevel EXACTLY as given.

                Return ONLY a JSON array.

                Example:

                [
                  {
                    "topicName":"DSA - Trees",
                    "category":"DSA",
                    "currentLevel":2,
                    "requiredLevel":4
                  }
                ]

                Categories must be one of:
                DSA
                Backend
                Database
                Core CS
                System Design

                JOB DESCRIPTION:

                """);

        sb.append(request.getJobDescription()).append("\n\n");

        sb.append("CANDIDATE SELF RATINGS:\n");

        for (AnalyzeRequest.SelfRating rating : request.getSelfRatings()) {
            sb.append("- ")
                    .append(rating.getTopicName())
                    .append(" (")
                    .append(rating.getCategory())
                    .append("): ")
                    .append(rating.getCurrentLevel())
                    .append("/5\n");
        }

        return sb.toString();
    }
}