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

import com.cryptoarena.customException.ApiError;
import com.cryptoarena.customException.DuplicateResourceException;
import com.cryptoarena.customException.DuplicateWatchlistException;
import com.cryptoarena.customException.InsufficientBalanceException;
import com.cryptoarena.customException.InsufficientHoldingException;
import com.cryptoarena.customException.InvalidOperationException;
import com.cryptoarena.customException.InvalidPaymentException;
import com.cryptoarena.customException.PaymentVerificationException;
import com.cryptoarena.customException.PremiumSubscriptionRequiredException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.customException.UnauthorizedException;
import com.cryptoarena.customException.UnauthorizedPaymentException;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

	// Resource Not Found
	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ApiError> handleResourceNotFound(ResourceNotFoundException ex, HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.NOT_FOUND.value(), "Not Found", ex.getMessage(),
				request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// Duplicate Resource
	@ExceptionHandler(DuplicateResourceException.class)
	public ResponseEntity<ApiError> handleDuplicate(DuplicateResourceException ex, HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.CONFLICT.value(), "Conflict", ex.getMessage(),
				request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.CONFLICT);
	}

	// Invalid Operation
	@ExceptionHandler(InvalidOperationException.class)
	public ResponseEntity<ApiError> handleInvalidOperation(InvalidOperationException ex, HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// Unauthorized
	@ExceptionHandler(UnauthorizedException.class)
	public ResponseEntity<ApiError> handleUnauthorized(UnauthorizedException ex, HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.UNAUTHORIZED.value(), "Unauthorized",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.UNAUTHORIZED);
	}

	@ExceptionHandler(InsufficientBalanceException.class)
	public ResponseEntity<ApiError> handleInsufficientBalanceException(InsufficientBalanceException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(InsufficientHoldingException.class)
	public ResponseEntity<ApiError> handleInsufficientHoldingException(InsufficientHoldingException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(DuplicateWatchlistException.class)
	public ResponseEntity<ApiError> handleDuplicateWatchlistException(DuplicateWatchlistException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(InvalidPaymentException.class)
	public ResponseEntity<ApiError> handleInvalidPaymentException(InvalidPaymentException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(UnauthorizedPaymentException.class)
	public ResponseEntity<ApiError> handleUnauthorizedPaymentException(UnauthorizedPaymentException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.FORBIDDEN.value(), "Forbidden", ex.getMessage(),
				request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.FORBIDDEN);
	}

	@ExceptionHandler(PaymentVerificationException.class)
	public ResponseEntity<ApiError> handlePaymentVerificationException(PaymentVerificationException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.BAD_REQUEST.value(), "Bad Request",
				ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(PremiumSubscriptionRequiredException.class)
	public ResponseEntity<ApiError> handlePremiumSubscriptionRequiredException(PremiumSubscriptionRequiredException ex,
			HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.FORBIDDEN.value(), "Forbidden", ex.getMessage(),
				request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.FORBIDDEN);
	}

	// Validation Errors
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, String>> handleValidation(MethodArgumentNotValidException ex) {

		Map<String, String> errors = new HashMap<>();

		ex.getBindingResult().getAllErrors().forEach(error -> {

			String field = ((FieldError) error).getField();
			String message = error.getDefaultMessage();

			errors.put(field, message);

		});

		return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
	}

	// Generic Exception
	@ExceptionHandler(Exception.class)
	public ResponseEntity<ApiError> handleException(Exception ex, HttpServletRequest request) {

		ApiError error = new ApiError(LocalDateTime.now(), HttpStatus.INTERNAL_SERVER_ERROR.value(),
				"Internal Server Error", ex.getMessage(), request.getRequestURI());

		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}