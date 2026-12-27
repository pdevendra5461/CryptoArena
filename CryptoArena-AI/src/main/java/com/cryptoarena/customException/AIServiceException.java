package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class AIServiceException extends RuntimeException {

    public AIServiceException(String message) {
        super(message);
    }

}