package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "coin_price_history")
@AttributeOverride(name = "id", column = @Column(name = "history_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "cryptocurrency")
public class CoinPriceHistory extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "crypto_id", nullable = false)
	private Cryptocurrency cryptocurrency;

	@Column(name = "price", precision = 18, scale = 2, nullable = false)
	private BigDecimal price;

	@Column(name = "market_cap", precision = 20, scale = 2)
	private BigDecimal marketCap;

	@Column(name = "volume_24h", precision = 20, scale = 2)
	private BigDecimal volume24h;

	@Column(name = "price_change_24h", precision = 8, scale = 2)
	private BigDecimal priceChange24h;

	@Column(name = "captured_at", nullable = false)
	private LocalDateTime capturedAt;

	public CoinPriceHistory(Cryptocurrency cryptocurrency, BigDecimal price, BigDecimal marketCap, BigDecimal volume24h,
			BigDecimal priceChange24h, LocalDateTime capturedAt) {

		this.cryptocurrency = cryptocurrency;
		this.price = price;
		this.marketCap = marketCap;
		this.volume24h = volume24h;
		this.priceChange24h = priceChange24h;
		this.capturedAt = capturedAt;
	}
}