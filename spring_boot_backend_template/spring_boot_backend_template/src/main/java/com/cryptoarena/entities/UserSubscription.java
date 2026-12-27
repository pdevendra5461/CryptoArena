package com.cryptoarena.entities;

import java.time.LocalDate;

import com.cryptoarena.enums.SubscriptionStatus;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "user_subscriptions")
@AttributeOverride(name = "id", column = @Column(name = "subscription_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = {"user", "subscriptionPlan", "payments"})
public class UserSubscription extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "plan_id", nullable = false)
	private SubscriptionPlan subscriptionPlan;

	@Column(name = "start_date", nullable = false)
	private LocalDate startDate;

	@Column(name = "end_date", nullable = false)
	private LocalDate endDate;

	@Enumerated(EnumType.STRING)
	@Column(name = "status", nullable = false, length = 20)
	private SubscriptionStatus status;

//	@OneToMany(mappedBy = "userSubscription")
//	private List<Payment> payments = new ArrayList<>();
	
	
	
	public UserSubscription(User user, SubscriptionPlan subscriptionPlan, LocalDate startDate, LocalDate endDate,
			SubscriptionStatus status) {

		this.user = user;
		this.subscriptionPlan = subscriptionPlan;
		this.startDate = startDate;
		this.endDate = endDate;
		this.status = status;
	}

}