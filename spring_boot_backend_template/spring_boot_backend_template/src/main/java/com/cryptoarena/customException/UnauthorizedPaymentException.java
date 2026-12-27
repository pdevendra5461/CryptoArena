package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class UnauthorizedPaymentException extends RuntimeException {

    public UnauthorizedPaymentException(String message) {
        super(message);
    }

}