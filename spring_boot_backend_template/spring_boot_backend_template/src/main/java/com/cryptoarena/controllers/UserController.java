package com.cryptoarena.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.services.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

	private final UserService userService;

	@GetMapping("/me")
	public ResponseEntity<UserResponseDto> getMyProfile() {

		return ResponseEntity.ok(userService.getMyProfile());
	}

	@PutMapping("/me")
	public ResponseEntity<UserResponseDto> updateMyProfile(@Valid @RequestBody UpdateUserRequestDto dto) {

		return ResponseEntity.ok(userService.updateMyProfile(dto));
	}

	@DeleteMapping("/me")
	public ResponseEntity<Void> deleteMyAccount() {

		userService.deleteMyAccount();

		return ResponseEntity.noContent().build();
	}
}