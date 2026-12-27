package com.cryptoarena.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoginResponseDto {

    private String message;

    private String token;

    private String tokenType = "Bearer";

    private UserResponseDto user;

}