package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "cryptocurrencies")
@AttributeOverride(name = "id", column = @Column(name = "cryptocurrency_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString
public class Cryptocurrency extends BaseEntity {

	@Column(name = "coin_id", length = 100, unique = true, nullable = false)
	private String coinGeckoId;

	@Column(name = "symbol", length = 15, nullable = false, unique = true)
	private String symbol;

	@Column(name = "name", length = 100, nullable = false)
	private String name;

	@Column(name = "image_url", length = 500)
	private String imageUrl;

	@Column(name = "is_active", nullable = false)
	private Boolean isActive = true;

	@Column(name = "current_price", precision = 18, scale = 2, nullable = false)
	private BigDecimal currentPrice = BigDecimal.ZERO;

	@Column(name = "market_cap", precision = 20, scale = 2)
	private BigDecimal marketCap = BigDecimal.ZERO;

	@Column(name = "market_cap_rank")
	private Integer marketCapRank;

	@Column(name = "volume_24h", precision = 20, scale = 2)
	private BigDecimal volume24h = BigDecimal.ZERO;

	@Column(name = "price_change_24h")
	private Double priceChange24h = 0.0;

	@OneToMany(mappedBy = "cryptocurrency")
	private List<CoinPriceHistory> priceHistory = new ArrayList<>();
	
	@Column(name = "high_24h", precision = 18, scale = 2)
	private BigDecimal high24h;

	@Column(name = "low_24h", precision = 18, scale = 2)
	private BigDecimal low24h;

	public Cryptocurrency(String coinGeckoId, String symbol, String name, String imageUrl) {

		this.coinGeckoId = coinGeckoId;
		this.symbol = symbol;
		this.name = name;
		this.imageUrl = imageUrl;
		this.isActive = true;
	}
}