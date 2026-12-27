package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class InvalidPaymentException extends RuntimeException {

    public InvalidPaymentException(String message) {
        super(message);
    }

}