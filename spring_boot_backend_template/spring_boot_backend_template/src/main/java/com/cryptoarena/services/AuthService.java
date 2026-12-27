package com.cryptoarena.services;

import com.cryptoarena.dtos.ForgotPasswordRequestDto;
import com.cryptoarena.dtos.LoginRequestDto;
import com.cryptoarena.dtos.LoginResponseDto;
import com.cryptoarena.dtos.RegisterRequestDto;
import com.cryptoarena.dtos.ResetPasswordRequestDto;
import com.cryptoarena.dtos.UserResponseDto;

public interface AuthService {

    // Register User
    UserResponseDto register(RegisterRequestDto request);

    // Login User
    LoginResponseDto login(LoginRequestDto request);

    // Logout User
    void logout(String token);

    // Forgot Password
    void forgotPassword(ForgotPasswordRequestDto request);

    // Reset Password
    void resetPassword(ResetPasswordRequestDto request);

}