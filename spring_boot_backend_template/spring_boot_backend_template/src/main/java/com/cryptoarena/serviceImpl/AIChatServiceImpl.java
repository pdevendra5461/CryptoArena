package com.cryptoarena.serviceImpl;

import java.time.LocalDate;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.cryptoarena.client.AIServiceClient;
import com.cryptoarena.customException.PremiumSubscriptionRequiredException;
import com.cryptoarena.dtos.ChatRequestDto;
import com.cryptoarena.dtos.ChatResponseDto;
import com.cryptoarena.entities.User;
import com.cryptoarena.repositories.UserRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.AIChatService;
import com.cryptoarena.services.SubscriptionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AIChatServiceImpl implements AIChatService {

	private final AIServiceClient aiServiceClient;

	private final UserRepository userRepository;

	private final SubscriptionService subscriptionService;

	/**
	 * Returns logged-in user.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	/**
	 * Free User -> 10 chats/day Premium -> Unlimited
	 */
	private void validateChatLimit(User user) {

		// Premium users
		if (subscriptionService.hasActiveSubscription(user.getId())) {
			return;
		}

		// Reset every day
		if (user.getLastAiRequestDate() == null || !user.getLastAiRequestDate().equals(LocalDate.now())) {

			user.setDailyAiRequests(0);
			user.setLastAiRequestDate(LocalDate.now());
		}

		// Daily limit
		if (user.getDailyAiRequests() >= 10) {

			throw new PremiumSubscriptionRequiredException(
					"Daily AI chat limit reached. Upgrade to Premium for unlimited AI chat.");
		}

		user.setDailyAiRequests(user.getDailyAiRequests() + 1);

		userRepository.save(user);
	}

	@Override
	public ChatResponseDto chat(ChatRequestDto request) {

		User user = getLoggedInUser();

		validateChatLimit(user);

		return aiServiceClient.chat(request);
	}

}