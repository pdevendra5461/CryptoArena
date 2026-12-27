package com.cryptoarena.client;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

import com.cryptoarena.dtos.CryptocurrencyRequestDto;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;

@FeignClient(name = "MARKET-SERVICE")
public interface MarketServiceClient {

	@PostMapping("/api/coingecko/sync")
	String syncCoins();

	@GetMapping("/api/cryptocurrencies")
	List<CryptocurrencyResponseDto> getAllCoins();

	@GetMapping("/api/cryptocurrencies/{id}")
	CryptocurrencyResponseDto getCoinById(@PathVariable Long id);

	@GetMapping("/api/cryptocurrencies/symbol/{symbol}")
	CryptocurrencyResponseDto getCoinBySymbol(@PathVariable String symbol);

	@GetMapping("/api/cryptocurrencies/search")
	List<CryptocurrencyResponseDto> searchCoins(@RequestParam String keyword);

	@PostMapping("/api/cryptocurrencies")
	CryptocurrencyResponseDto addCoin(@RequestBody CryptocurrencyRequestDto dto);

	@PutMapping("/api/cryptocurrencies/{id}")
	CryptocurrencyResponseDto updateCoin(@PathVariable Long id, @RequestBody CryptocurrencyRequestDto dto);

	@DeleteMapping("/api/cryptocurrencies/{id}")
	void deleteCoin(@PathVariable Long id);

	@GetMapping("/api/cryptocurrencies/count")
	Long getCoinCount();
	
	
}