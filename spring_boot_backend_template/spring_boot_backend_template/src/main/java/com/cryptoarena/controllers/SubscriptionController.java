package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.SubscriptionPlanResponseDto;
import com.cryptoarena.dtos.UserSubscriptionResponseDto;
import com.cryptoarena.services.SubscriptionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
public class SubscriptionController {

	private final SubscriptionService subscriptionService;

	@GetMapping("/plans")
	public ResponseEntity<List<SubscriptionPlanResponseDto>> getAllPlans() {

		return ResponseEntity.ok(subscriptionService.getAllPlans());
	}

	@PostMapping("/subscribe/{planId}")
	public ResponseEntity<UserSubscriptionResponseDto> subscribe(@PathVariable Long planId) {

		return ResponseEntity.ok(subscriptionService.subscribe(planId));
	}

	@GetMapping("/my-plan")
	public ResponseEntity<UserSubscriptionResponseDto> getMySubscription() {

		return ResponseEntity.ok(subscriptionService.getMySubscription());
	}

	@DeleteMapping("/cancel")
	public ResponseEntity<Void> cancelSubscription() {

		subscriptionService.cancelSubscription();

		return ResponseEntity.noContent().build();
	}
}