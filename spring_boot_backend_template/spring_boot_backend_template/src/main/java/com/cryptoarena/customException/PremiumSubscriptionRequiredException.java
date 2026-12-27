package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class PremiumSubscriptionRequiredException extends RuntimeException {

    public PremiumSubscriptionRequiredException(String message) {
        super(message);
    }

}