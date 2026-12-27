package com.cryptoarena.dtos;

import java.math.BigDecimal;

import com.cryptoarena.enums.TransactionType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class TransactionRequestDto {

    private Long cryptocurrencyId;

    private BigDecimal quantity;

    private TransactionType transactionType;

}