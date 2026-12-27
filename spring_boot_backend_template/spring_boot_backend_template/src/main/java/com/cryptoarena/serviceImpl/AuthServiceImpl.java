package com.cryptoarena.serviceImpl;

import java.time.LocalDateTime;
import java.util.UUID;

import org.modelmapper.ModelMapper;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.DuplicateResourceException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.ForgotPasswordRequestDto;
import com.cryptoarena.dtos.LoginRequestDto;
import com.cryptoarena.dtos.LoginResponseDto;
import com.cryptoarena.dtos.RegisterRequestDto;
import com.cryptoarena.dtos.ResetPasswordRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.entities.Portfolio;
import com.cryptoarena.entities.User;
import com.cryptoarena.enums.Role;
import com.cryptoarena.enums.UserStatus;
import com.cryptoarena.repositories.PortfolioRepository;
import com.cryptoarena.repositories.UserRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.security.JwtService;
import com.cryptoarena.services.AuthService;
import com.cryptoarena.services.EmailService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

	private final UserRepository userRepository;
	private final PortfolioRepository portfolioRepository;
	private final ModelMapper modelMapper;

	private final AuthenticationManager authenticationManager;
	private final JwtService jwtService;
	private final PasswordEncoder passwordEncoder;
	private final EmailService emailService;
	
	@Override
	public UserResponseDto register(RegisterRequestDto request) {

		if (userRepository.existsByUserName(request.getUserName())) {
			throw new DuplicateResourceException("Username already exists.");
		}

		if (userRepository.existsByEmail(request.getEmail())) {
			throw new DuplicateResourceException("Email already exists.");
		}

		if (userRepository.existsByPhoneNo(request.getPhoneNo())) {
			throw new DuplicateResourceException("Phone number already exists.");
		}

		User user = modelMapper.map(request, User.class);

		// Encrypt Password
		user.setPassword(passwordEncoder.encode(request.getPassword()));

		user.setRole(Role.USER);
		user.setStatus(UserStatus.ACTIVE);

		User savedUser = userRepository.save(user);

		// Create Portfolio
		Portfolio portfolio = new Portfolio();
		portfolio.setUser(savedUser);
		portfolioRepository.save(portfolio);

		return modelMapper.map(savedUser, UserResponseDto.class);
	}

	@Override
	public LoginResponseDto login(LoginRequestDto request) {

		Authentication authentication = authenticationManager
				.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		User user = userDetails.getUser();

		String token = jwtService.generateToken(user.getEmail());

		LoginResponseDto response = new LoginResponseDto();

		response.setMessage("Login Successful");
		response.setToken(token);
		response.setTokenType("Bearer");
		response.setUser(modelMapper.map(user, UserResponseDto.class));

		return response;
	}

	@Override
	public void logout(String token) {
		// JWT is stateless.
		// Token blacklisting can be implemented later if required.
	}

	@Override
	public void forgotPassword(ForgotPasswordRequestDto request) {

	    User user = userRepository.findByEmail(request.getEmail())
	            .orElseThrow(() ->
	                    new ResourceNotFoundException("User not found with email : " + request.getEmail()));

	    String token = UUID.randomUUID().toString();

	    user.setResetToken(token);
	    user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(15));

	    userRepository.save(user);

	    String resetLink =
	            "http://localhost:3000/reset-password?token=" + token;

	    emailService.sendPasswordResetEmail(
	            user.getEmail(),
	            user.getUserName(),
	            resetLink
	    );
	}

	@Override
	public void resetPassword(ResetPasswordRequestDto request) {

	    User user = userRepository.findByResetToken(request.getToken())
	            .orElseThrow(() ->
	                    new ResourceNotFoundException("Invalid reset token."));

	    if (user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
	        throw new RuntimeException("Reset link has expired.");
	    }

	    user.setPassword(
	            passwordEncoder.encode(request.getPassword()));

	    user.setResetToken(null);
	    user.setResetTokenExpiry(null);

	    userRepository.save(user);
	}
}