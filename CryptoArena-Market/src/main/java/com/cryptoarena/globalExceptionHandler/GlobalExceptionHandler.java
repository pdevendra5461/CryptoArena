package com.cryptoarena.globalExceptionHandler;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.cryptoarena.customException.CoinGeckoServiceException;
import com.cryptoarena.dto.ApiError;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(CoinGeckoServiceException.class)
	public ResponseEntity<ApiError> handleCoinGeckoServiceException(CoinGeckoServiceException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.SERVICE_UNAVAILABLE.value(),
				"CoinGecko Service Error", ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.SERVICE_UNAVAILABLE);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<ApiError> handleGenericException(Exception ex, HttpServletRequest request) {

		// Print the actual error in console for debugging
		ex.printStackTrace();

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.INTERNAL_SERVER_ERROR.value(),
				"Internal Server Error", ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}