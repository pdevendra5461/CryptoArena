package com.cryptoarena.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dto.ChatRequestDto;
import com.cryptoarena.dto.ChatResponseDto;
import com.cryptoarena.service.AIChatService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@Validated
public class AIChatController {

    private final AIChatService aiChatService;

    /**
     * AI Chat Endpoint
     */
    @PostMapping
    public ResponseEntity<ChatResponseDto> chat(
            @Valid @RequestBody ChatRequestDto request) {

        return ResponseEntity.ok(aiChatService.chat(request));
    }

}