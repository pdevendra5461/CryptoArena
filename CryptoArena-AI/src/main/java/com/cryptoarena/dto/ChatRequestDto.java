package com.cryptoarena.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ChatRequestDto {

    @NotBlank(message = "Prompt is required.")
    private String prompt;

}