package com.cryptoarena.serviceImpl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.customException.InsufficientBalanceException;
import com.cryptoarena.customException.InsufficientHoldingException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;
import com.cryptoarena.dtos.TransactionRequestDto;
import com.cryptoarena.dtos.TransactionResponseDto;
import com.cryptoarena.entities.Portfolio;
import com.cryptoarena.entities.PortfolioHolding;
import com.cryptoarena.entities.Transaction;
import com.cryptoarena.entities.User;
import com.cryptoarena.repositories.PortfolioHoldingRepository;
import com.cryptoarena.repositories.PortfolioRepository;
import com.cryptoarena.repositories.TransactionRepository;
import com.cryptoarena.services.TransactionService;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import com.cryptoarena.security.CustomUserDetails;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class TransactionServiceImpl implements TransactionService {

	private final TransactionRepository transactionRepository;
	private final PortfolioRepository portfolioRepository;
	private final PortfolioHoldingRepository portfolioHoldingRepository;
	private final MarketServiceClient marketServiceClient;
	private final ModelMapper modelMapper;

	private User getLoggedInUser() { // helper method

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	public TransactionResponseDto buyCoin(TransactionRequestDto request) {

		User user = getLoggedInUser();

		Portfolio portfolio = portfolioRepository.findByUserId(user.getId())
				.orElseThrow(() -> new ResourceNotFoundException("Portfolio not found."));

		// Fetch cryptocurrency from Market Service
		CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(request.getCryptocurrencyId());

		BigDecimal pricePerCoin = crypto.getCurrentPrice();
		BigDecimal totalAmount = request.getQuantity().multiply(pricePerCoin);

		if (portfolio.getVirtualBalance().compareTo(totalAmount) < 0) {
			throw new InsufficientBalanceException("Insufficient virtual balance.");
		}

		PortfolioHolding holding = portfolioHoldingRepository
				.findByPortfolioIdAndCryptocurrencyId(portfolio.getId(), crypto.getId()).orElse(null);

		if (holding == null) {

			holding = new PortfolioHolding();
			holding.setPortfolio(portfolio);
			holding.setCryptocurrencyId(crypto.getId());
			holding.setQuantity(request.getQuantity());
			holding.setAverageBuyPrice(pricePerCoin);

		} else {

			BigDecimal oldQty = holding.getQuantity();
			BigDecimal newQty = oldQty.add(request.getQuantity());

			BigDecimal oldValue = oldQty.multiply(holding.getAverageBuyPrice());
			BigDecimal newValue = request.getQuantity().multiply(pricePerCoin);

			BigDecimal averagePrice = oldValue.add(newValue).divide(newQty, 2, RoundingMode.HALF_UP);

			holding.setQuantity(newQty);
			holding.setAverageBuyPrice(averagePrice);
		}

		portfolioHoldingRepository.save(holding);

		// Update Portfolio
		portfolio.setVirtualBalance(portfolio.getVirtualBalance().subtract(totalAmount));

		updatePortfolioSummary(portfolio);

		// Save Transaction
		Transaction transaction = new Transaction();

		transaction.setPortfolio(portfolio);
		transaction.setCryptocurrencyId(crypto.getId());
		transaction.setTransactionType(request.getTransactionType());
		transaction.setQuantity(request.getQuantity());
		transaction.setPricePerCoin(pricePerCoin);
		transaction.setTotalAmount(totalAmount);
		transaction.setTransactionTime(LocalDateTime.now());

		Transaction savedTransaction = transactionRepository.save(transaction);

		TransactionResponseDto response = modelMapper.map(savedTransaction, TransactionResponseDto.class);

		response.setCoinName(crypto.getName());
		response.setSymbol(crypto.getSymbol());

		return response;
	}

	@Override
	public TransactionResponseDto sellCoin(TransactionRequestDto request) {

		User user = getLoggedInUser();

		Portfolio portfolio = portfolioRepository.findByUserId(user.getId())
				.orElseThrow(() -> new ResourceNotFoundException("Portfolio not found."));

		// Fetch latest cryptocurrency from Market Service
		CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(request.getCryptocurrencyId());

		PortfolioHolding holding = portfolioHoldingRepository
				.findByPortfolioIdAndCryptocurrencyId(portfolio.getId(), crypto.getId())
				.orElseThrow(() -> new ResourceNotFoundException("You don't own this cryptocurrency."));

		// Check quantity
		if (holding.getQuantity().compareTo(request.getQuantity()) < 0) {
			throw new InsufficientHoldingException("Insufficient quantity to sell.");
		}

		BigDecimal pricePerCoin = crypto.getCurrentPrice();
		BigDecimal totalAmount = request.getQuantity().multiply(pricePerCoin);

		// Update Holding
		BigDecimal remainingQuantity = holding.getQuantity().subtract(request.getQuantity());

		if (remainingQuantity.compareTo(BigDecimal.ZERO) == 0) {

			portfolioHoldingRepository.delete(holding);

		} else {

			holding.setQuantity(remainingQuantity);
			portfolioHoldingRepository.save(holding);
		}

		portfolio.setVirtualBalance(portfolio.getVirtualBalance().add(totalAmount));

		updatePortfolioSummary(portfolio);
		// Save Transaction
		Transaction transaction = new Transaction();

		transaction.setPortfolio(portfolio);
		transaction.setCryptocurrencyId(crypto.getId());
		transaction.setTransactionType(request.getTransactionType());
		transaction.setQuantity(request.getQuantity());
		transaction.setPricePerCoin(pricePerCoin);
		transaction.setTotalAmount(totalAmount);
		transaction.setTransactionTime(LocalDateTime.now());

		Transaction savedTransaction = transactionRepository.save(transaction);

		TransactionResponseDto dto = modelMapper.map(savedTransaction, TransactionResponseDto.class);

		dto.setCoinName(crypto.getName());
		dto.setSymbol(crypto.getSymbol());

		return dto;
	}

	@Override
	@Transactional(readOnly = true)
	public List<TransactionResponseDto> getTransactionHistory() {

		User user = getLoggedInUser();

		Portfolio portfolio = portfolioRepository.findByUserId(user.getId())
				.orElseThrow(() -> new ResourceNotFoundException("Portfolio not found."));

		List<Transaction> transactions = transactionRepository
				.findByPortfolioIdOrderByTransactionTimeDesc(portfolio.getId());

		return transactions.stream().map(transaction -> {

			TransactionResponseDto dto = modelMapper.map(transaction, TransactionResponseDto.class);

			// Fetch cryptocurrency details from Market Service
			CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(transaction.getCryptocurrencyId());

			dto.setCoinName(crypto.getName());
			dto.setSymbol(crypto.getSymbol());

			return dto;

		}).toList();
	}
//	private void updatePortfolioSummary(Portfolio portfolio) {
//	    BigDecimal currentValue = BigDecimal.ZERO;
//
//	    for (PortfolioHolding holding : portfolio.getHoldings()) {
//
//	        BigDecimal value = holding.getQuantity()
//	                .multiply(holding.getCryptocurrency().getCurrentPrice());
//
//	        currentValue = currentValue.add(value);
//	    }
//
//	    portfolio.setCurrentValue(currentValue);
//
//	    BigDecimal profitLoss =
//	            currentValue.subtract(portfolio.getTotalInvestment());
//
//	    portfolio.setProfitLoss(profitLoss);
//
//	    if (portfolio.getTotalInvestment().compareTo(BigDecimal.ZERO) > 0) {
//
//	        BigDecimal percentage = profitLoss
//	                .multiply(new BigDecimal("100"))
//	                .divide(portfolio.getTotalInvestment(), 2,
//	                        RoundingMode.HALF_UP);
//
//	        portfolio.setTotalReturnPercentage(
//	                percentage.doubleValue());
//	    }

	private void updatePortfolioSummary(Portfolio portfolio) {

		List<PortfolioHolding> holdings = portfolioHoldingRepository.findByPortfolioId(portfolio.getId());

		BigDecimal totalInvestment = BigDecimal.ZERO;
		BigDecimal currentValue = BigDecimal.ZERO;

		for (PortfolioHolding holding : holdings) {

			CryptocurrencyResponseDto coin = marketServiceClient.getCoinById(holding.getCryptocurrencyId());

			BigDecimal investment = holding.getQuantity().multiply(holding.getAverageBuyPrice());

			BigDecimal current = holding.getQuantity().multiply(coin.getCurrentPrice());

			totalInvestment = totalInvestment.add(investment);

			currentValue = currentValue.add(current);
		}

		portfolio.setTotalInvestment(totalInvestment);

		portfolio.setCurrentValue(currentValue);

		BigDecimal profitLoss = currentValue.subtract(totalInvestment);

		portfolio.setProfitLoss(profitLoss);

		if (totalInvestment.compareTo(BigDecimal.ZERO) > 0) {

			BigDecimal percentage = profitLoss.multiply(new BigDecimal("100")).divide(totalInvestment, 2,
					RoundingMode.HALF_UP);

			portfolio.setTotalReturnPercentage(percentage.doubleValue());

		} else {

			portfolio.setTotalReturnPercentage(0.0);
		}

		portfolioRepository.save(portfolio);
	}

}
