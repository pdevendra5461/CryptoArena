package com.cryptoarena.dtos;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.cryptoarena.enums.PlanType;
import com.cryptoarena.enums.SubscriptionStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserSubscriptionResponseDto {

    private Long subscriptionId;

    private String planName;

    private PlanType planType;

    private BigDecimal planPrice;

    private LocalDate startDate;

    private LocalDate endDate;

    private SubscriptionStatus status;

}