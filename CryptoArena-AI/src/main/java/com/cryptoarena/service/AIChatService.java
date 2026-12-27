package com.cryptoarena.service;

import com.cryptoarena.dto.ChatRequestDto;
import com.cryptoarena.dto.ChatResponseDto;

public interface AIChatService {

    ChatResponseDto chat(ChatRequestDto request);

}