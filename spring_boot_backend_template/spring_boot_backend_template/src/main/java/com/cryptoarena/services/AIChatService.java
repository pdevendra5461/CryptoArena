package com.cryptoarena.services;

import com.cryptoarena.dtos.ChatRequestDto;
import com.cryptoarena.dtos.ChatResponseDto;

public interface AIChatService {

    ChatResponseDto chat(ChatRequestDto request);

}