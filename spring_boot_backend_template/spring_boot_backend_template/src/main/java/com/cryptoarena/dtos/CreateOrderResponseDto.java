package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateOrderResponseDto {

    private String orderId;

    private String currency;

    private BigDecimal amount;

    private String key;

    private Long paymentId;

}