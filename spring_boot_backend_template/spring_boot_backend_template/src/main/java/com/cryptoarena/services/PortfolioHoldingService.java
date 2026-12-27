package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.PortfolioHoldingResponseDto;

public interface PortfolioHoldingService {

    List<PortfolioHoldingResponseDto> getPortfolioHoldings(Long userId);

}