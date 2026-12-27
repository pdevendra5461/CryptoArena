package com.cryptoarena.dtos;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.PaymentStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentResponseDto {

    private Long paymentId;

    private String planName;

    private BigDecimal amount;

    private String currency;

    private String razorpayOrderId;

    private String razorpayPaymentId;

    private PaymentStatus paymentStatus;

    private LocalDateTime paymentDate;

}