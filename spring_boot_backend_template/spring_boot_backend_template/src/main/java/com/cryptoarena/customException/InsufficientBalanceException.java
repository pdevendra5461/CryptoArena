package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class InsufficientBalanceException extends RuntimeException {

    public InsufficientBalanceException(String message) {
        super(message);
    }
}