package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.TransactionRequestDto;
import com.cryptoarena.dtos.TransactionResponseDto;
import com.cryptoarena.services.TransactionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

	private final TransactionService transactionService;

	@PostMapping("/buy")
	public ResponseEntity<TransactionResponseDto> buyCoin(@RequestBody TransactionRequestDto request) {

		return new ResponseEntity<>(transactionService.buyCoin(request), HttpStatus.CREATED);
	}

	@PostMapping("/sell")
	public ResponseEntity<TransactionResponseDto> sellCoin(@RequestBody TransactionRequestDto request) {

		return ResponseEntity.ok(transactionService.sellCoin(request));
	}

	@GetMapping("/history")
	public ResponseEntity<List<TransactionResponseDto>> getTransactionHistory() {

		return ResponseEntity.ok(transactionService.getTransactionHistory());
	}
}