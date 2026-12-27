package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.AdminDashboardDto;
import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;

public interface AdminService {

	AdminDashboardDto getDashboard();

	List<UserResponseDto> getAllUsers();

	UserResponseDto getUserById(Long id);

	UserResponseDto updateUser(Long id, UpdateUserRequestDto dto);

	void deleteUser(Long id);

}