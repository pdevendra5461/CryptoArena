package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.SubscriptionPlanResponseDto;
import com.cryptoarena.dtos.UserSubscriptionResponseDto;
import com.cryptoarena.entities.SubscriptionPlan;
import com.cryptoarena.entities.User;

public interface SubscriptionService {

	List<SubscriptionPlanResponseDto> getAllPlans();

	UserSubscriptionResponseDto subscribe(Long planId);

	UserSubscriptionResponseDto getMySubscription();

	void cancelSubscription();

	void activateSubscription(User user, SubscriptionPlan plan);

	boolean hasActiveSubscription(Long userId);
}