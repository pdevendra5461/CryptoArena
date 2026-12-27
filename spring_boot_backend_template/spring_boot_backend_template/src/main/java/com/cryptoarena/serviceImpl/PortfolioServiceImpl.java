package com.cryptoarena.serviceImpl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;
import com.cryptoarena.dtos.PortfolioResponseDto;
import com.cryptoarena.entities.Portfolio;
import com.cryptoarena.entities.PortfolioHolding;
import com.cryptoarena.entities.User;
import com.cryptoarena.repositories.PortfolioHoldingRepository;
import com.cryptoarena.repositories.PortfolioRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.PortfolioService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class PortfolioServiceImpl implements PortfolioService {

	private final PortfolioRepository portfolioRepository;
	private final ModelMapper modelMapper;

	private final PortfolioHoldingRepository portfolioHoldingRepository;

	private final MarketServiceClient marketServiceClient;

	/**
	 * Returns the currently authenticated user.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	public PortfolioResponseDto getMyPortfolio() {

		User user = getLoggedInUser();

		Portfolio portfolio = portfolioRepository.findByUserId(user.getId())
				.orElseThrow(() -> new ResourceNotFoundException("Portfolio not found for the logged-in user."));

		List<PortfolioHolding> holdings = portfolioHoldingRepository.findByPortfolioId(portfolio.getId());

		BigDecimal currentValue = BigDecimal.ZERO;

		for (PortfolioHolding holding : holdings) {

			CryptocurrencyResponseDto coin = marketServiceClient.getCoinById(holding.getCryptocurrencyId());

			currentValue = currentValue.add(holding.getQuantity().multiply(coin.getCurrentPrice()));
		}

		portfolio.setCurrentValue(currentValue);

		BigDecimal profit = currentValue.subtract(portfolio.getTotalInvestment());

		portfolio.setProfitLoss(profit);

		if (portfolio.getTotalInvestment().compareTo(BigDecimal.ZERO) > 0) {

			BigDecimal percentage = profit.multiply(new BigDecimal("100")).divide(portfolio.getTotalInvestment(), 2,
					RoundingMode.HALF_UP);

			portfolio.setTotalReturnPercentage(percentage.doubleValue());
		}

		portfolioRepository.save(portfolio);

		return modelMapper.map(portfolio, PortfolioResponseDto.class);
	}
}