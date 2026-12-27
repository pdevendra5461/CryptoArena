package com.cryptoarena.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VerifyPaymentRequestDto {

    @NotBlank(message = "Razorpay Order Id is required")
    private String razorpayOrderId;

    @NotBlank(message = "Razorpay Payment Id is required")
    private String razorpayPaymentId;

    @NotBlank(message = "Razorpay Signature is required")
    private String razorpaySignature;

    @NotNull(message = "Payment Id is required")
    private Long paymentId;

}