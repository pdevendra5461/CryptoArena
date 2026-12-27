package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CryptocurrencyResponseDto {

    private Long id;

    private String coinGeckoId;

    private String name;

    private String symbol;

    private String imageUrl;

    private BigDecimal currentPrice;

    private BigDecimal marketCap;

    private BigDecimal volume24h;

    private Double priceChange24h;

    private Double marketCapRank;
}