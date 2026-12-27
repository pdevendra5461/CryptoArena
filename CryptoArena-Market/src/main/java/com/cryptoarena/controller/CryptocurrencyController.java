package com.cryptoarena.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dto.CryptocurrencyRequestDto;
import com.cryptoarena.dto.CryptocurrencyResponseDto;
import com.cryptoarena.serviceImpl.CryptocurrencyServiceImpl;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
@RestController
@RequestMapping("/api/cryptocurrencies")
@RequiredArgsConstructor
public class CryptocurrencyController {

	private final CryptocurrencyServiceImpl cryptocurrencyService;

	// Add Cryptocurrency
	@PostMapping
	public ResponseEntity<CryptocurrencyResponseDto> addCoin(@Valid @RequestBody CryptocurrencyRequestDto dto) {

		return new ResponseEntity<>(cryptocurrencyService.addCoin(dto), HttpStatus.CREATED);
	}

	// Get All Cryptocurrencies
	@GetMapping
	public ResponseEntity<List<CryptocurrencyResponseDto>> getAllCoins() {

		return ResponseEntity.ok(cryptocurrencyService.getAllCoins());
	}

	// Get Cryptocurrency By Id
	@GetMapping("/{id}")
	public ResponseEntity<CryptocurrencyResponseDto> getCoinById(@PathVariable Long id) {

		return ResponseEntity.ok(cryptocurrencyService.getCoinById(id));
	}

	// Get Cryptocurrency By Symbol
	@GetMapping("/symbol/{symbol}")
	public ResponseEntity<CryptocurrencyResponseDto> getCoinBySymbol(@PathVariable String symbol) {

		return ResponseEntity.ok(cryptocurrencyService.getCoinBySymbol(symbol));
	}

	// Search Cryptocurrency By Name
	@GetMapping("/search")
	public ResponseEntity<List<CryptocurrencyResponseDto>> searchCoins(@RequestParam String keyword) {

		return ResponseEntity.ok(cryptocurrencyService.searchCoins(keyword));
	}

	// Update Cryptocurrency
	@PutMapping("/{id}")
	public ResponseEntity<CryptocurrencyResponseDto> updateCoin(@PathVariable Long id,
			@Valid @RequestBody CryptocurrencyRequestDto dto) {

		return ResponseEntity.ok(cryptocurrencyService.updateCoin(id, dto));
	}

	// Delete Cryptocurrency
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteCoin(@PathVariable Long id) {

		cryptocurrencyService.deleteCoin(id);

		return ResponseEntity.noContent().build();
	}
	
	
	@GetMapping("/count")
	public ResponseEntity<Long> getCoinCount() {

	    return ResponseEntity.ok(cryptocurrencyService.getCoinCount());

	}

}