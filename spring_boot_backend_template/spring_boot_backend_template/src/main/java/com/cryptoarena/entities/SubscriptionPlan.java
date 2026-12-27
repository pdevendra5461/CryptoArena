package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.cryptoarena.enums.PlanType;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "subscription_plans")
@AttributeOverride(name = "id", column = @Column(name = "plan_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "userSubscriptions")
public class SubscriptionPlan extends BaseEntity {

	@Column(name = "plan_name", length = 50, nullable = false, unique = true)
	private String planName;

	@Enumerated(EnumType.STRING)
	@Column(name = "plan_type", nullable = false, length = 20)
	private PlanType planType;

	@Column(name = "plan_price", precision = 10, scale = 2, nullable = false)
	private BigDecimal planPrice;

	@Column(name = "duration_in_days", nullable = false)
	private Integer durationInDays;

	@Column(name = "description", length = 500)
	private String description;

	@Column(name = "is_active", nullable = false)
	private boolean isActive = true;

	@OneToMany(mappedBy = "subscriptionPlan")
	private List<UserSubscription> userSubscriptions = new ArrayList<>();

	public SubscriptionPlan(String planName, PlanType planType, BigDecimal planPrice, Integer durationInDays,
			String description, boolean isActive) {

		this.planName = planName;
		this.planType = planType;
		this.planPrice = planPrice;
		this.durationInDays = durationInDays;
		this.description = description;
		this.isActive = isActive;
	}

}