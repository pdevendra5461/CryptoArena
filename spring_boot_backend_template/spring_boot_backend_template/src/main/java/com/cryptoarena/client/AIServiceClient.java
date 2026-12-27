package com.cryptoarena.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.cryptoarena.dtos.ChatRequestDto;
import com.cryptoarena.dtos.ChatResponseDto;

@FeignClient(
	    name = "AI-SERVICE",
	    path = "/api/chat"
	)
	public interface AIServiceClient {

	    @PostMapping
	    ChatResponseDto chat(@RequestBody ChatRequestDto request);

	}