package com.cryptoarena.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.User;

public interface UserRepository extends JpaRepository<User, Long> {

	// Find User
	Optional<User> findByUserName(String userName);

	Optional<User> findByEmail(String email);

	Optional<User> findByPhoneNo(String phoneNo);

	// Exists Check (Registration)
	boolean existsByUserName(String userName);

	boolean existsByEmail(String email);

	boolean existsByPhoneNo(String phoneNo);

	// Exists Check (Update Profile)
	boolean existsByUserNameAndIdNot(String userName, Long id);

	boolean existsByEmailAndIdNot(String email, Long id);

	boolean existsByPhoneNoAndIdNot(String phoneNo, Long id);

	Optional<User> findByResetToken(String resetToken);
}