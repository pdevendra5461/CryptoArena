package com.cryptoarena.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cryptoarena.dtos.PortfolioResponseDto;
import com.cryptoarena.services.PortfolioService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/portfolios")
@RequiredArgsConstructor
public class PortfolioController {

	private final PortfolioService portfolioService;

	@GetMapping("/my-portfolio")
	public ResponseEntity<PortfolioResponseDto> getMyPortfolio() {

		return ResponseEntity.ok(portfolioService.getMyPortfolio());
	}
}