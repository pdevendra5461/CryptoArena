package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.PriceAlertRequestDto;
import com.cryptoarena.dtos.PriceAlertResponseDto;
import com.cryptoarena.services.PriceAlertService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/alerts")
@RequiredArgsConstructor
public class PriceAlertController {

	private final PriceAlertService priceAlertService;

	@PostMapping
	public ResponseEntity<PriceAlertResponseDto> createAlert(@RequestBody PriceAlertRequestDto request) {

		return new ResponseEntity<>(priceAlertService.createAlert(request), HttpStatus.CREATED);
	}

	
	@GetMapping("/my-alerts")
	public ResponseEntity<List<PriceAlertResponseDto>> getUserAlerts() {

	    return ResponseEntity.ok(priceAlertService.getUserAlerts());
	}
	@PutMapping("/{alertId}")
	public ResponseEntity<PriceAlertResponseDto> updateAlert(@PathVariable Long alertId,
			@RequestBody PriceAlertRequestDto request) {

		return ResponseEntity.ok(priceAlertService.updateAlert(alertId, request));
	}

	@DeleteMapping("/{alertId}")
	public ResponseEntity<String> deleteAlert(@PathVariable Long alertId) {

		priceAlertService.deleteAlert(alertId);

		return ResponseEntity.ok("Price alert deleted successfully.");
	}
}