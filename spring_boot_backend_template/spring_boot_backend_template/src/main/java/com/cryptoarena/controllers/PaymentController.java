package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.CreateOrderRequestDto;
import com.cryptoarena.dtos.CreateOrderResponseDto;
import com.cryptoarena.dtos.PaymentResponseDto;
import com.cryptoarena.dtos.VerifyPaymentRequestDto;
import com.cryptoarena.services.PaymentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@Validated
public class PaymentController {

	private final PaymentService paymentService;

	/**
	 * Create Razorpay Order
	 */
	@PostMapping("/create-order")
	public ResponseEntity<CreateOrderResponseDto> createOrder(@Valid @RequestBody CreateOrderRequestDto request) {

		return new ResponseEntity<>(paymentService.createOrder(request), HttpStatus.CREATED);
	}

	/**
	 * Verify Razorpay Payment
	 */
	@PostMapping("/verify")
	public ResponseEntity<PaymentResponseDto> verifyPayment(@Valid @RequestBody VerifyPaymentRequestDto request) {

		return ResponseEntity.ok(paymentService.verifyPayment(request));
	}

	/**
	 * Logged-in User Payment History
	 */
	@GetMapping("/my-payments")
	public ResponseEntity<List<PaymentResponseDto>> getMyPayments() {

		return ResponseEntity.ok(paymentService.getMyPayments());
	}

}