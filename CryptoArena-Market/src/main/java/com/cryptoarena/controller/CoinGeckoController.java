package com.cryptoarena.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dto.ChartPointDto;
import com.cryptoarena.service.CoinGeckoService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/coingecko")
@RequiredArgsConstructor
public class CoinGeckoController {

	private final CoinGeckoService coinGeckoService;

	@PostMapping("/sync")
	public ResponseEntity<String> syncCoins() {

		coinGeckoService.syncCoins();

		return ResponseEntity.ok("Cryptocurrencies synchronized successfully.");

	}

	// Get Chart Data
	@GetMapping("/chart/{coinId}")
	public ResponseEntity<List<ChartPointDto>> getChart(@PathVariable String coinId,
			@RequestParam(defaultValue = "1") int days) {

		return ResponseEntity.ok(coinGeckoService.getCoinChart(coinId, days));
	}

}