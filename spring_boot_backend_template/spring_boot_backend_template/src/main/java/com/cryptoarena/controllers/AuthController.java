package com.cryptoarena.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.ForgotPasswordRequestDto;
import com.cryptoarena.dtos.LoginRequestDto;
import com.cryptoarena.dtos.LoginResponseDto;
import com.cryptoarena.dtos.RegisterRequestDto;
import com.cryptoarena.dtos.ResetPasswordRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.services.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Validated
public class AuthController {

	private final AuthService authService;

	// ================= Register =================

	@PostMapping("/register")
	public ResponseEntity<UserResponseDto> register(
			@Valid @RequestBody RegisterRequestDto request) {

		return ResponseEntity.status(HttpStatus.CREATED)
				.body(authService.register(request));
	}

	// ================= Login =================

	@PostMapping("/login")
	public ResponseEntity<LoginResponseDto> login(
			@Valid @RequestBody LoginRequestDto request) {

		return ResponseEntity.ok(authService.login(request));
	}

	// ================= Forgot Password =================

	@PostMapping("/forgot-password")
	public ResponseEntity<String> forgotPassword(
			@Valid @RequestBody ForgotPasswordRequestDto request) {

		authService.forgotPassword(request);

		return ResponseEntity.ok(
				"Password reset link has been sent to your email.");
	}

	// ================= Reset Password =================

	@PostMapping("/reset-password")
	public ResponseEntity<String> resetPassword(
			@Valid @RequestBody ResetPasswordRequestDto request) {

		authService.resetPassword(request);

		return ResponseEntity.ok(
				"Password has been reset successfully.");
	}

}