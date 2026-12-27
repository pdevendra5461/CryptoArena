package com.cryptoarena.customException;

@SuppressWarnings("serial")
public class DuplicateWatchlistException extends RuntimeException {

    public DuplicateWatchlistException(String message) {
        super(message);
    }

}