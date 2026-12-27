package com.cryptoarena.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.customException.DuplicateWatchlistException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;
import com.cryptoarena.dtos.WatchlistRequestDto;
import com.cryptoarena.dtos.WatchlistResponseDto;
import com.cryptoarena.entities.User;
import com.cryptoarena.entities.Watchlist;
import com.cryptoarena.repositories.WatchlistRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.WatchlistService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class WatchlistServiceImpl implements WatchlistService {

	private final WatchlistRepository watchlistRepository;
	private final MarketServiceClient marketServiceClient;
	private final ModelMapper modelMapper;

	/**
	 * Returns the currently authenticated user.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	public WatchlistResponseDto addToWatchlist(WatchlistRequestDto request) {
		System.out.println("Request ID = " + request.getCryptocurrencyId());
		System.out.println(request);
		System.out.println(request.getCryptocurrencyId());

		User user = getLoggedInUser();

		// Verify coin exists in Market Service
		CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(request.getCryptocurrencyId());

		if (watchlistRepository.existsByUserIdAndCryptocurrencyId(user.getId(), crypto.getId())) {

			throw new DuplicateWatchlistException("Cryptocurrency already exists in watchlist.");
		}

		Watchlist watchlist = new Watchlist();

		watchlist.setUser(user);
		watchlist.setCryptocurrencyId(crypto.getId());

		Watchlist saved = watchlistRepository.save(watchlist);

		WatchlistResponseDto response = modelMapper.map(saved, WatchlistResponseDto.class);

		response.setCryptocurrencyId(crypto.getId());
		response.setCoinName(crypto.getName());
		response.setSymbol(crypto.getSymbol());
		response.setImageUrl(crypto.getImageUrl());

		return response;
	}

	@Override
	@Transactional(readOnly = true)
	public List<WatchlistResponseDto> getUserWatchlist() {

		User user = getLoggedInUser();

		return watchlistRepository.findByUserId(user.getId()).stream().map(watchlist -> {

			CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(watchlist.getCryptocurrencyId());

			WatchlistResponseDto dto = modelMapper.map(watchlist, WatchlistResponseDto.class);

			CryptocurrencyResponseDto coin = marketServiceClient.getCoinById(watchlist.getCryptocurrencyId());

			dto.setCoinId(coin.getCoinGeckoId());
			dto.setCoinName(coin.getName());
			dto.setSymbol(coin.getSymbol());
			dto.setImageUrl(coin.getImageUrl());
			dto.setCurrentPrice(coin.getCurrentPrice());
			dto.setMarketCap(coin.getMarketCap());
			dto.setChange24h(coin.getPriceChange24h());

			return dto;

		}).collect(Collectors.toList());
	}

	@Override
	public void removeFromWatchlist(Long cryptocurrencyId) {

		User user = getLoggedInUser();

		Watchlist watchlist = watchlistRepository.findByUserIdAndCryptocurrencyId(user.getId(), cryptocurrencyId)
				.orElseThrow(() -> new ResourceNotFoundException("Watchlist item not found."));

		watchlistRepository.delete(watchlist);
	}
}