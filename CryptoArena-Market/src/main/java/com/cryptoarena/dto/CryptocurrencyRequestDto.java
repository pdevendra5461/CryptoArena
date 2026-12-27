package com.cryptoarena.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CryptocurrencyRequestDto {

    private String coinGeckoId;

    private String symbol;

    private String name;

    private String imageUrl;

    private BigDecimal currentPrice;

    private BigDecimal marketCap;

    private Integer marketCapRank;

    private BigDecimal volume24h;

    private Double priceChange24h;
}