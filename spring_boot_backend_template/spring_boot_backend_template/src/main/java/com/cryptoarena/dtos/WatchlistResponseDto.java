package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class WatchlistResponseDto {

    private Long id;

    private Long cryptocurrencyId;

    private String coinId;          // bitcoin

    private String coinName;

    private String symbol;

    private String imageUrl;

    private BigDecimal currentPrice;

    private BigDecimal marketCap;

    private Double change24h;
}