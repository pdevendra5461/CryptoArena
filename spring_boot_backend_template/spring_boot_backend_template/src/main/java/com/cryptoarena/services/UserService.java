package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;

public interface UserService {

	// User APIs
	UserResponseDto getMyProfile();

	UserResponseDto updateMyProfile(UpdateUserRequestDto dto);

	void deleteMyAccount();

	// Admin APIs
	List<UserResponseDto> getAllUsers();

	UserResponseDto getUserById(Long id);

	UserResponseDto getUserByUserName(String userName);

	UserResponseDto getUserByEmail(String email);

	UserResponseDto updateUser(Long id, UpdateUserRequestDto dto);

	void deleteUser(Long id);

}