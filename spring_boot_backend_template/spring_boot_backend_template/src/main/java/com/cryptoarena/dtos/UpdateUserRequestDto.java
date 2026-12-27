package com.cryptoarena.dtos;

import com.cryptoarena.enums.Role;
import com.cryptoarena.enums.UserStatus;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateUserRequestDto {

    @Size(min = 4, max = 30)
    private String userName;

    @Email(message = "Invalid email")
    private String email;

    @Pattern(
        regexp = "^[6-9]\\d{9}$",
        message = "Enter valid 10 digit mobile number"
    )
    private String phoneNo;

    private String profileImage;

    // Admin fields
    private Role role;

    private UserStatus status;
}