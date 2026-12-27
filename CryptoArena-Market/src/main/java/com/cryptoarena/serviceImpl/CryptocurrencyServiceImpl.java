package com.cryptoarena.serviceImpl;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.DuplicateResourceException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dto.CryptocurrencyRequestDto;
import com.cryptoarena.dto.CryptocurrencyResponseDto;
import com.cryptoarena.entities.Cryptocurrency;
import com.cryptoarena.repositories.CryptocurrencyRepository;
import com.cryptoarena.service.CryptoService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class CryptocurrencyServiceImpl implements CryptoService {

	private final CryptocurrencyRepository cryptocurrencyRepository;
	private final ModelMapper modelMapper;

	@Override
	public List<CryptocurrencyResponseDto> getAllCoins() {

		return cryptocurrencyRepository.findAll().stream()
				.map(coin -> modelMapper.map(coin, CryptocurrencyResponseDto.class)).toList();
	}

	@Override
	public CryptocurrencyResponseDto getCoinById(Long id) {

		Cryptocurrency coin = cryptocurrencyRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Cryptocurrency not found with id : " + id));

		return modelMapper.map(coin, CryptocurrencyResponseDto.class);
	}

	@Override
	public CryptocurrencyResponseDto getCoinBySymbol(String symbol) {

		Cryptocurrency coin = cryptocurrencyRepository.findBySymbol(symbol)
				.orElseThrow(() -> new ResourceNotFoundException("Cryptocurrency not found with symbol : " + symbol));

		return modelMapper.map(coin, CryptocurrencyResponseDto.class);
	}

	@Override
	public List<CryptocurrencyResponseDto> searchCoins(String keyword) {

		return cryptocurrencyRepository.findByNameContainingIgnoreCase(keyword).stream()
				.map(coin -> modelMapper.map(coin, CryptocurrencyResponseDto.class)).toList();
	}

	@Override
	public CryptocurrencyResponseDto addCoin(CryptocurrencyRequestDto dto) {

		if (cryptocurrencyRepository.existsByCoinGeckoId(dto.getCoinGeckoId())) {
			throw new DuplicateResourceException("CoinGecko ID already exists.");
		}

		if (cryptocurrencyRepository.existsBySymbol(dto.getSymbol())) {
			throw new DuplicateResourceException("Symbol already exists.");
		}

		Cryptocurrency coin = modelMapper.map(dto, Cryptocurrency.class);

		Cryptocurrency savedCoin = cryptocurrencyRepository.save(coin);

		return modelMapper.map(savedCoin, CryptocurrencyResponseDto.class);
	}

	@Override
	public CryptocurrencyResponseDto updateCoin(Long id, CryptocurrencyRequestDto dto) {

		Cryptocurrency coin = cryptocurrencyRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Cryptocurrency not found with id : " + id));

		coin.setCoinGeckoId(dto.getCoinGeckoId());
		coin.setName(dto.getName());
		coin.setSymbol(dto.getSymbol());
		coin.setImageUrl(dto.getImageUrl());
		coin.setCurrentPrice(dto.getCurrentPrice());
		coin.setMarketCap(dto.getMarketCap());
		coin.setMarketCapRank(dto.getMarketCapRank());
		coin.setVolume24h(dto.getVolume24h());
		coin.setPriceChange24h(dto.getPriceChange24h());

		Cryptocurrency updatedCoin = cryptocurrencyRepository.save(coin);

		return modelMapper.map(updatedCoin, CryptocurrencyResponseDto.class);
	}

	@Override
	public void deleteCoin(Long id) {

		Cryptocurrency coin = cryptocurrencyRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Cryptocurrency not found with id : " + id));

		cryptocurrencyRepository.delete(coin);
	}

	@Override
	@Transactional(readOnly = true)
	public Long getCoinCount() {

		return cryptocurrencyRepository.count();
	}

}