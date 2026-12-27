package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.CreateOrderRequestDto;
import com.cryptoarena.dtos.CreateOrderResponseDto;
import com.cryptoarena.dtos.PaymentResponseDto;
import com.cryptoarena.dtos.VerifyPaymentRequestDto;

public interface PaymentService {

    CreateOrderResponseDto createOrder(CreateOrderRequestDto request);

    PaymentResponseDto verifyPayment(VerifyPaymentRequestDto request);

    List<PaymentResponseDto> getMyPayments();

}