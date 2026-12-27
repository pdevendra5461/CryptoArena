package com.cryptoarena.controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.PortfolioHoldingResponseDto;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.PortfolioHoldingService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/portfolio-holdings")
@RequiredArgsConstructor
public class PortfolioHoldingController {

    private final PortfolioHoldingService portfolioHoldingService;

    @GetMapping
    public ResponseEntity<List<PortfolioHoldingResponseDto>> getMyHoldings() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        return ResponseEntity.ok(
                portfolioHoldingService.getPortfolioHoldings(
                        userDetails.getUser().getId()));
    }
}