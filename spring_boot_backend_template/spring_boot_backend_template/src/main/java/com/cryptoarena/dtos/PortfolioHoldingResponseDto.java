package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PortfolioHoldingResponseDto {

    private Long id;

    private Long cryptocurrencyId;

    private String coinId;

    private String coinName;

    private String symbol;

    private String imageUrl;

    private BigDecimal quantity;

    private BigDecimal averageBuyPrice;

    // Calculated values (not stored in DB)
    private BigDecimal currentPrice;

    private BigDecimal currentValue;

    private BigDecimal profitLoss;

    private Double returnPercentage;

}