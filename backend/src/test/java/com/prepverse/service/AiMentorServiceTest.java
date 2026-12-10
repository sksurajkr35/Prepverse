package com.prepverse.service;

import static org.hamcrest.Matchers.containsString;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.header;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.jsonPath;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.method;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.requestTo;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withStatus;
import static org.springframework.test.web.client.response.MockRestResponseCreators.withSuccess;

import com.prepverse.dto.AiMentorRequest;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

class AiMentorServiceTest {

    @Test
    void returnsDemoResponseWhenApiKeyBlank() {
        AiMentorService service = new AiMentorService(RestClient.create(), "", "gemini-3.5-flash-lite");

        String reply = service.ask(new AiMentorRequest("Explain BFS", List.of(), null));

        assertTrue(reply.startsWith("[PrepVerse AI Demo Response]"));
    }

    @Test
    void preservesModelRoleInHistoryAndExtractsText() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiMentorService service = new AiMentorService(builder.build(), "test-key", "gemini-3.5-flash-lite");

        server.expect(requestTo(containsString("/models/gemini-3.5-flash-lite:generateContent")))
            .andExpect(method(HttpMethod.POST))
            .andExpect(header("x-goog-api-key", "test-key"))
            .andExpect(jsonPath("$.contents[0].role").value("model"))
            .andExpect(jsonPath("$.contents[0].parts[0].text").value("Previous mentor answer"))
            .andExpect(jsonPath("$.contents[1].role").value("user"))
            .andExpect(jsonPath("$.contents[1].parts[0].text").value("Follow-up question"))
            .andRespond(withSuccess(
                "{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"Live reply\"}]}}]}",
                MediaType.APPLICATION_JSON));

        String reply = service.ask(new AiMentorRequest(
            "Follow-up question",
            List.of(
                new AiMentorRequest.ChatMessage("model", "Previous mentor answer"),
                new AiMentorRequest.ChatMessage("user", "  ")
            ),
            "Target Amazon"
        ));

        assertEquals("Live reply", reply);
        server.verify();
    }

    @Test
    void fallsBackToDemoResponseOnUpstreamError() {
        RestClient.Builder builder = RestClient.builder();
        MockRestServiceServer server = MockRestServiceServer.bindTo(builder).build();
        AiMentorService service = new AiMentorService(builder.build(), "test-key", "gemini-3.5-flash-lite");

        server.expect(requestTo(containsString(":generateContent")))
            .andRespond(withStatus(HttpStatus.NOT_FOUND).body("{\"error\":\"not found\"}"));

        String reply = service.ask(new AiMentorRequest("Explain DP", List.of(), null));

        assertTrue(reply.contains("[PrepVerse AI Demo Response]"));
        assertTrue(reply.contains("Live AI service is currently unavailable"));
        server.verify();
    }

    @Test
    void extractTextSkipsThoughtParts() {
        Map<String, Object> payload = Map.of(
            "candidates", List.of(
                Map.of(
                    "content", Map.of(
                        "parts", List.of(
                            Map.of("thought", true, "text", "internal reasoning"),
                            Map.of("text", "Final answer")
                        )
                    )
                )
            )
        );

        assertEquals("Final answer", AiMentorService.extractText(payload));
        assertNull(AiMentorService.extractText(Map.of()));
    }
}
