package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.TransactionType;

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
@Table(name = "transactions")
@AttributeOverride(name = "id", column = @Column(name = "transaction_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "portfolio")
public class Transaction extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "portfolio_id", nullable = false)
	private Portfolio portfolio;

	// Cryptocurrency belongs to Market Service
	@Column(name = "cryptocurrency_id", nullable = false)
	private Long cryptocurrencyId;

	@Enumerated(EnumType.STRING)
	@Column(name = "transaction_type", nullable = false, length = 10)
	private TransactionType transactionType;

	@Column(name = "quantity", precision = 20, scale = 8, nullable = false)
	private BigDecimal quantity;

	@Column(name = "price_per_coin", precision = 18, scale = 2, nullable = false)
	private BigDecimal pricePerCoin;

	@Column(name = "total_amount", precision = 20, scale = 2, nullable = false)
	private BigDecimal totalAmount;

	@Column(name = "transaction_time", nullable = false)
	private LocalDateTime transactionTime;

	public Transaction(Portfolio portfolio, Long cryptocurrencyId, TransactionType transactionType, BigDecimal quantity,
			BigDecimal pricePerCoin, BigDecimal totalAmount, LocalDateTime transactionTime) {

		this.portfolio = portfolio;
		this.cryptocurrencyId = cryptocurrencyId;
		this.transactionType = transactionType;
		this.quantity = quantity;
		this.pricePerCoin = pricePerCoin;
		this.totalAmount = totalAmount;
		this.transactionTime = transactionTime;
	}
}