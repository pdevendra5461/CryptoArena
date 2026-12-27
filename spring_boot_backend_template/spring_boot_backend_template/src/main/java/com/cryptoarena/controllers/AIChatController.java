package com.cryptoarena.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.ChatRequestDto;
import com.cryptoarena.dtos.ChatResponseDto;
import com.cryptoarena.services.AIChatService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIChatController {

	private final AIChatService aiChatService;

	@PostMapping("/chat")
	public ResponseEntity<ChatResponseDto> chat(@Valid @RequestBody ChatRequestDto request) {

		return ResponseEntity.ok(aiChatService.chat(request));
	}
}