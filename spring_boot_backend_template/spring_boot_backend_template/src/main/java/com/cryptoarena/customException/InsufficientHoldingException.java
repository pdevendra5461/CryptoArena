package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class InsufficientHoldingException extends RuntimeException {
	public InsufficientHoldingException(String message) {
		super(message);
	}
}
