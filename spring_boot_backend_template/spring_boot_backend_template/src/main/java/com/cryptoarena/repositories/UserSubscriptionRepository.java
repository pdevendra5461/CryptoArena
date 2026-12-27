package com.cryptoarena.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.UserSubscription;
import com.cryptoarena.enums.SubscriptionStatus;

public interface UserSubscriptionRepository extends JpaRepository<UserSubscription, Long> {

	Optional<UserSubscription> findByUserIdAndStatus(Long userId, SubscriptionStatus status);

}