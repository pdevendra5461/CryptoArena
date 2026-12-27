package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.AdminDashboardDto;
import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.services.AdminService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

	private final AdminService adminService;

	@GetMapping("/dashboard")
	public ResponseEntity<AdminDashboardDto> getDashboard() {

		return ResponseEntity.ok(adminService.getDashboard());
	}

	@GetMapping("/users")
	public ResponseEntity<List<UserResponseDto>> getAllUsers() {

		return ResponseEntity.ok(adminService.getAllUsers());
	}

	@GetMapping("/users/{id}")
	public ResponseEntity<UserResponseDto> getUserById(@PathVariable Long id) {

		return ResponseEntity.ok(adminService.getUserById(id));
	}

	@PutMapping("/users/{id}")
	public ResponseEntity<UserResponseDto> updateUser(@PathVariable Long id,
			@Valid @RequestBody UpdateUserRequestDto dto) {

		return ResponseEntity.ok(adminService.updateUser(id, dto));
	}

	@DeleteMapping("/users/{id}")
	public ResponseEntity<Void> deleteUser(@PathVariable Long id) {

		adminService.deleteUser(id);

		return ResponseEntity.noContent().build();
	}
}