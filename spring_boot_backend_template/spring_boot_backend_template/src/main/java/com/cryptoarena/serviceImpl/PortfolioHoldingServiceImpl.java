package com.cryptoarena.serviceImpl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;
import com.cryptoarena.dtos.PortfolioHoldingResponseDto;
import com.cryptoarena.entities.Portfolio;
import com.cryptoarena.entities.PortfolioHolding;
import com.cryptoarena.repositories.PortfolioHoldingRepository;
import com.cryptoarena.repositories.PortfolioRepository;
import com.cryptoarena.services.PortfolioHoldingService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class PortfolioHoldingServiceImpl implements PortfolioHoldingService {

	private final PortfolioRepository portfolioRepository;
	private final PortfolioHoldingRepository portfolioHoldingRepository;
	private final ModelMapper modelMapper;
	private final MarketServiceClient marketServiceClient;

	@Override
	public List<PortfolioHoldingResponseDto> getPortfolioHoldings(Long userId) {

		Portfolio portfolio = portfolioRepository.findByUserId(userId)
				.orElseThrow(() -> new ResourceNotFoundException("Portfolio not found for user id : " + userId));

		List<PortfolioHolding> holdings = portfolioHoldingRepository.findByPortfolioId(portfolio.getId());

		return holdings.stream().map(holding -> {

			PortfolioHoldingResponseDto dto = modelMapper.map(holding, PortfolioHoldingResponseDto.class);

			CryptocurrencyResponseDto coin = marketServiceClient.getCoinById(holding.getCryptocurrencyId());

			dto.setCoinName(coin.getName());
			dto.setSymbol(coin.getSymbol());
			dto.setCoinId(coin.getCoinGeckoId());
			dto.setImageUrl(coin.getImageUrl());
			dto.setCurrentPrice(coin.getCurrentPrice());

			BigDecimal currentValue = holding.getQuantity().multiply(coin.getCurrentPrice());

			dto.setCurrentValue(currentValue);

			BigDecimal investment = holding.getQuantity().multiply(holding.getAverageBuyPrice());

			BigDecimal profit = currentValue.subtract(investment);

			dto.setProfitLoss(profit);

			if (investment.compareTo(BigDecimal.ZERO) > 0) {

				dto.setReturnPercentage(profit.multiply(new BigDecimal("100"))
						.divide(investment, 2, RoundingMode.HALF_UP).doubleValue());
			}

			return dto;

		}).collect(Collectors.toList());
	}
}