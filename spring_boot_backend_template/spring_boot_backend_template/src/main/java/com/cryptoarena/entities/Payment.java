package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.PaymentStatus;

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
@Table(name = "payments")
@AttributeOverride(name = "id", column = @Column(name = "payment_id"))

@Getter
@Setter
@NoArgsConstructor
@ToString(exclude = { "user", "subscriptionPlan" })
public class Payment extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "plan_id", nullable = false)
	private SubscriptionPlan subscriptionPlan;

	@Column(nullable = false, precision = 10, scale = 2)
	private BigDecimal amount;

	@Column(nullable = false, length = 10)
	private String currency = "INR";

	@Enumerated(EnumType.STRING)
	@Column(name = "payment_status", nullable = false)
	private PaymentStatus paymentStatus;

	@Column(name = "razorpay_order_id", unique = true, length = 100)
	private String razorpayOrderId;

	@Column(name = "razorpay_payment_id", unique = true, length = 100)
	private String razorpayPaymentId;

	@Column(name = "payment_date")
	private LocalDateTime paymentDate;

	public Payment(User user, SubscriptionPlan subscriptionPlan, BigDecimal amount, String currency,
			PaymentStatus paymentStatus, String razorpayOrderId, String razorpayPaymentId, LocalDateTime paymentDate) {

		this.user = user;
		this.subscriptionPlan = subscriptionPlan;
		this.amount = amount;
		this.currency = currency;
		this.paymentStatus = paymentStatus;
		this.razorpayOrderId = razorpayOrderId;
		this.razorpayPaymentId = razorpayPaymentId;
		this.paymentDate = paymentDate;
	}
}