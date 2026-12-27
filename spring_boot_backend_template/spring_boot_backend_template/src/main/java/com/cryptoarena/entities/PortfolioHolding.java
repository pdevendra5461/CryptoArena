package com.cryptoarena.entities;

import java.math.BigDecimal;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "portfolio_holdings", uniqueConstraints = {
		@UniqueConstraint(columnNames = { "portfolio_id", "cryptocurrency_id" }) })
@AttributeOverride(name = "id", column = @Column(name = "holding_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "portfolio")
public class PortfolioHolding extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "portfolio_id", nullable = false)
	private Portfolio portfolio;

	// Cryptocurrency belongs to Market Service
	@Column(name = "cryptocurrency_id", nullable = false)
	private Long cryptocurrencyId;

	@Column(name = "quantity", precision = 20, scale = 8, nullable = false)
	private BigDecimal quantity;

	@Column(name = "average_buy_price", precision = 18, scale = 2, nullable = false)
	private BigDecimal averageBuyPrice;

	public PortfolioHolding(Portfolio portfolio, Long cryptocurrencyId, BigDecimal quantity,
			BigDecimal averageBuyPrice) {

		this.portfolio = portfolio;
		this.cryptocurrencyId = cryptocurrencyId;
		this.quantity = quantity;
		this.averageBuyPrice = averageBuyPrice;
	}
}