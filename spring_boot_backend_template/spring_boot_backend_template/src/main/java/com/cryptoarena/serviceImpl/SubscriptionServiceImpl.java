package com.cryptoarena.serviceImpl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.SubscriptionPlanResponseDto;
import com.cryptoarena.dtos.UserSubscriptionResponseDto;
import com.cryptoarena.entities.SubscriptionPlan;
import com.cryptoarena.entities.User;
import com.cryptoarena.entities.UserSubscription;
import com.cryptoarena.enums.SubscriptionStatus;
import com.cryptoarena.repositories.SubscriptionPlanRepository;
import com.cryptoarena.repositories.UserSubscriptionRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.SubscriptionService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SubscriptionServiceImpl implements SubscriptionService {

	private final SubscriptionPlanRepository subscriptionPlanRepository;
	private final UserSubscriptionRepository userSubscriptionRepository;

	/**
	 * Returns the currently authenticated user.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	@Transactional(readOnly = true)
	public List<SubscriptionPlanResponseDto> getAllPlans() {

		return subscriptionPlanRepository.findAll().stream().map(plan -> {

			SubscriptionPlanResponseDto dto = new SubscriptionPlanResponseDto();

			dto.setPlanId(plan.getId());
			dto.setPlanName(plan.getPlanName());
			dto.setPlanType(plan.getPlanType());
			dto.setPlanPrice(plan.getPlanPrice());
			dto.setDurationInDays(plan.getDurationInDays());
			dto.setDescription(plan.getDescription());
			dto.setActive(plan.isActive());

			return dto;
		}).toList();
	}

	@Override
	public UserSubscriptionResponseDto subscribe(Long planId) {

		User user = getLoggedInUser();

		SubscriptionPlan plan = subscriptionPlanRepository.findById(planId)
				.orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found."));

		// Expire existing active subscription
		userSubscriptionRepository.findByUserIdAndStatus(user.getId(), SubscriptionStatus.ACTIVE)
				.ifPresent(subscription -> {

					subscription.setStatus(SubscriptionStatus.EXPIRED);

					userSubscriptionRepository.save(subscription);
				});

		UserSubscription subscription = new UserSubscription();

		subscription.setUser(user);
		subscription.setSubscriptionPlan(plan);
		subscription.setStartDate(LocalDate.now());
		subscription.setEndDate(LocalDate.now().plusDays(plan.getDurationInDays()));
		subscription.setStatus(SubscriptionStatus.ACTIVE);

		UserSubscription saved = userSubscriptionRepository.save(subscription);

		UserSubscriptionResponseDto dto = new UserSubscriptionResponseDto();

		dto.setSubscriptionId(saved.getId());
		dto.setPlanName(plan.getPlanName());
		dto.setPlanType(plan.getPlanType());
		dto.setPlanPrice(plan.getPlanPrice());
		dto.setStartDate(saved.getStartDate());
		dto.setEndDate(saved.getEndDate());
		dto.setStatus(saved.getStatus());

		return dto;
	}

	@Override
	@Transactional(readOnly = true)
	public UserSubscriptionResponseDto getMySubscription() {

		User user = getLoggedInUser();

		UserSubscription subscription = userSubscriptionRepository
				.findByUserIdAndStatus(user.getId(), SubscriptionStatus.ACTIVE)
				.orElseThrow(() -> new ResourceNotFoundException("No active subscription found."));

		UserSubscriptionResponseDto dto = new UserSubscriptionResponseDto();

		dto.setSubscriptionId(subscription.getId());
		dto.setPlanName(subscription.getSubscriptionPlan().getPlanName());
		dto.setPlanType(subscription.getSubscriptionPlan().getPlanType());
		dto.setPlanPrice(subscription.getSubscriptionPlan().getPlanPrice());
		dto.setStartDate(subscription.getStartDate());
		dto.setEndDate(subscription.getEndDate());
		dto.setStatus(subscription.getStatus());

		return dto;
	}

	@Override
	public void cancelSubscription() {

		User user = getLoggedInUser();

		UserSubscription subscription = userSubscriptionRepository
				.findByUserIdAndStatus(user.getId(), SubscriptionStatus.ACTIVE)
				.orElseThrow(() -> new ResourceNotFoundException("No active subscription found."));

		subscription.setStatus(SubscriptionStatus.CANCELLED);

		userSubscriptionRepository.save(subscription);
	}

	@Override
	public void activateSubscription(User user, SubscriptionPlan plan) {

		userSubscriptionRepository.findByUserIdAndStatus(user.getId(), SubscriptionStatus.ACTIVE)
				.ifPresent(subscription -> {

					subscription.setStatus(SubscriptionStatus.EXPIRED);

					userSubscriptionRepository.save(subscription);
				});

		UserSubscription subscription = new UserSubscription();

		subscription.setUser(user);
		subscription.setSubscriptionPlan(plan);

		LocalDate startDate = LocalDate.now();

		subscription.setStartDate(startDate);
		subscription.setEndDate(startDate.plusDays(plan.getDurationInDays()));

		subscription.setStatus(SubscriptionStatus.ACTIVE);

		userSubscriptionRepository.save(subscription);
	}

	@Override
	@Transactional(readOnly = true)
	public boolean hasActiveSubscription(Long userId) {

		return userSubscriptionRepository.findByUserIdAndStatus(userId, SubscriptionStatus.ACTIVE).isPresent();
	}

}