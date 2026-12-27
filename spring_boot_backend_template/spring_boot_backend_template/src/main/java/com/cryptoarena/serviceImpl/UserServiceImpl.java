package com.cryptoarena.serviceImpl;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.DuplicateResourceException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.entities.User;
import com.cryptoarena.repositories.UserRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.UserService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final UserRepository userRepository;
	private final ModelMapper modelMapper;

	/**
	 * Get currently logged-in user from JWT
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	@Transactional(readOnly = true)
	public UserResponseDto getMyProfile() {

		User user = getLoggedInUser();

		return modelMapper.map(user, UserResponseDto.class);
	}

	@Override
	public UserResponseDto updateMyProfile(UpdateUserRequestDto dto) {

		User user = getLoggedInUser();

		if (userRepository.existsByUserNameAndIdNot(dto.getUserName(), user.getId())) {
			throw new DuplicateResourceException("Username already exists.");
		}

		if (userRepository.existsByEmailAndIdNot(dto.getEmail(), user.getId())) {
			throw new DuplicateResourceException("Email already exists.");
		}

		if (userRepository.existsByPhoneNoAndIdNot(dto.getPhoneNo(), user.getId())) {
			throw new DuplicateResourceException("Phone number already exists.");
		}

		user.setUserName(dto.getUserName());
		user.setEmail(dto.getEmail());
		user.setPhoneNo(dto.getPhoneNo());
		user.setProfileImage(dto.getProfileImage());

		User updatedUser = userRepository.save(user);

		return modelMapper.map(updatedUser, UserResponseDto.class);
	}

	@Override
	public void deleteMyAccount() {

		User user = getLoggedInUser();

		userRepository.delete(user);
	}

	// ==========================
	// ADMIN APIs
	// ==========================

	@Override
	@Transactional(readOnly = true)
	public List<UserResponseDto> getAllUsers() {

		return userRepository.findAll().stream().map(user -> modelMapper.map(user, UserResponseDto.class)).toList();
	}

	@Override
	@Transactional(readOnly = true)
	public UserResponseDto getUserById(Long id) {

		User user = userRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with id : " + id));

		return modelMapper.map(user, UserResponseDto.class);
	}

	@Override
	@Transactional(readOnly = true)
	public UserResponseDto getUserByUserName(String userName) {

		User user = userRepository.findByUserName(userName)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with username : " + userName));

		return modelMapper.map(user, UserResponseDto.class);
	}

	@Override
	@Transactional(readOnly = true)
	public UserResponseDto getUserByEmail(String email) {

		User user = userRepository.findByEmail(email)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with email : " + email));

		return modelMapper.map(user, UserResponseDto.class);
	}

	@Override
	public UserResponseDto updateUser(Long id, UpdateUserRequestDto dto) {

		User user = userRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with id : " + id));

		if (dto.getUserName() != null) {

			if (userRepository.existsByUserNameAndIdNot(dto.getUserName(), id)) {
				throw new DuplicateResourceException("Username already exists.");
			}

			user.setUserName(dto.getUserName());
		}

		if (dto.getEmail() != null) {

			if (userRepository.existsByEmailAndIdNot(dto.getEmail(), id)) {
				throw new DuplicateResourceException("Email already exists.");
			}

			user.setEmail(dto.getEmail());
		}

		if (dto.getPhoneNo() != null) {

			if (userRepository.existsByPhoneNoAndIdNot(dto.getPhoneNo(), id)) {
				throw new DuplicateResourceException("Phone number already exists.");
			}

			user.setPhoneNo(dto.getPhoneNo());
		}

		if (dto.getProfileImage() != null) {
			user.setProfileImage(dto.getProfileImage());
		}

		// Admin fields
		if (dto.getRole() != null) {
			user.setRole(dto.getRole());
		}

		if (dto.getStatus() != null) {
			user.setStatus(dto.getStatus());
		}

		User updatedUser = userRepository.save(user);

		return modelMapper.map(updatedUser, UserResponseDto.class);
	}

	@Override
	public void deleteUser(Long id) {

		User user = userRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with id : " + id));

		userRepository.delete(user);
	}

}