package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class PaymentVerificationException extends RuntimeException {

    public PaymentVerificationException(String message) {
        super(message);
    }

}