package com.cryptoarena.dtos;

import com.cryptoarena.enums.Role;
import com.cryptoarena.enums.UserStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserResponseDto {

    private Long id;

    private String userName;

    private String email;

    private String phoneNo;

    private String profileImage;

    private Role role;

    private UserStatus status;

    private Boolean isPremium;
}