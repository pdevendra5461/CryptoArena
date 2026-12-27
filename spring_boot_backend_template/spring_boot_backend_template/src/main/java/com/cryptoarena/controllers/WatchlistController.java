package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.WatchlistRequestDto;
import com.cryptoarena.dtos.WatchlistResponseDto;
import com.cryptoarena.services.WatchlistService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/watchlist")
@RequiredArgsConstructor
public class WatchlistController {

	private final WatchlistService watchlistService;

	@PostMapping
	public ResponseEntity<WatchlistResponseDto> addToWatchlist(@RequestBody WatchlistRequestDto request) {

		return new ResponseEntity<>(watchlistService.addToWatchlist(request), HttpStatus.CREATED);
	}

	@GetMapping("/my-watchlist")
	public ResponseEntity<List<WatchlistResponseDto>> getMyWatchlist() {

		return ResponseEntity.ok(watchlistService.getUserWatchlist());
	}

	@DeleteMapping("/{cryptocurrencyId}")
	public ResponseEntity<String> removeFromWatchlist(@PathVariable Long cryptocurrencyId) {

		watchlistService.removeFromWatchlist(cryptocurrencyId);

		return ResponseEntity.ok("Cryptocurrency removed from watchlist successfully.");
	}
}