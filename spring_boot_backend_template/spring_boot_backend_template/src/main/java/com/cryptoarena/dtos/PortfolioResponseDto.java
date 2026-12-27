package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PortfolioResponseDto {

    private Long id;

    private BigDecimal virtualBalance;

    private BigDecimal totalInvestment;

    private BigDecimal currentValue;

    private BigDecimal profitLoss;

    private Double totalReturnPercentage;

}