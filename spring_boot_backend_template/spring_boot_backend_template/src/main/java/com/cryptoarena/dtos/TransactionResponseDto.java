package com.cryptoarena.dtos;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.TransactionType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TransactionResponseDto {

    private Long id;

    private String coinName;

    private String symbol;

    private TransactionType transactionType;

    private BigDecimal quantity;

    private BigDecimal pricePerCoin;

    private BigDecimal totalAmount;

    private LocalDateTime transactionTime;

}