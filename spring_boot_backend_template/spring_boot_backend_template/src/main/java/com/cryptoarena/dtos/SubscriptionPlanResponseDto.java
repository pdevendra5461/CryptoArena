package com.cryptoarena.dtos;

import java.math.BigDecimal;

import com.cryptoarena.enums.PlanType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SubscriptionPlanResponseDto {

	private Long planId;

	private String planName;

	private PlanType planType;

	private BigDecimal planPrice;

	private Integer durationInDays;

	private String description;

	private boolean isActive;

}