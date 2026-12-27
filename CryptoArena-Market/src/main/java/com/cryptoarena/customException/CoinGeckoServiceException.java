package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class CoinGeckoServiceException extends RuntimeException {

    public CoinGeckoServiceException(String message) {
        super(message);
    }
}