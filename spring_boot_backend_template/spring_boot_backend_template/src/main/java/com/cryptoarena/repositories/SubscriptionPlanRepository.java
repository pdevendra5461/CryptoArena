package com.cryptoarena.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.SubscriptionPlan;

public interface SubscriptionPlanRepository extends JpaRepository<SubscriptionPlan, Long> {

}
