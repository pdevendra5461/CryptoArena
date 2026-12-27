package com.cryptoarena.serviceImpl;

import java.util.Arrays;
import java.util.List;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import com.cryptoarena.customException.CoinGeckoServiceException;
import com.cryptoarena.dto.ChartPointDto;
import com.cryptoarena.dto.CoinGeckoChartDto;
import com.cryptoarena.dto.CoinGeckoCoinDto;
import com.cryptoarena.entities.Cryptocurrency;
import com.cryptoarena.repositories.CryptocurrencyRepository;
import com.cryptoarena.service.CoinGeckoService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class CoinGeckoServiceImpl implements CoinGeckoService {

	private static final String COINGECKO_API = "https://api.coingecko.com/api/v3/coins/markets" + "?vs_currency=inr"
			+ "&order=market_cap_desc" + "&per_page=100" + "&page=1" + "&sparkline=false";

	private final RestTemplate restTemplate;
	private final CryptocurrencyRepository cryptocurrencyRepository;
	private static final String MARKET_CHART_API = "https://api.coingecko.com/api/v3/coins/";

	@Override
	public void syncCoins() {

		try {

			CoinGeckoCoinDto[] response = restTemplate.getForObject(COINGECKO_API, CoinGeckoCoinDto[].class);

			if (response == null) {
				return;
			}

			List<CoinGeckoCoinDto> coins = Arrays.asList(response);

			for (CoinGeckoCoinDto coin : coins) {

				Cryptocurrency cryptocurrency = cryptocurrencyRepository.findByCoinGeckoId(coin.getId())
						.orElse(new Cryptocurrency());

				cryptocurrency.setCoinGeckoId(coin.getId());
				cryptocurrency.setName(coin.getName());
				cryptocurrency.setSymbol(coin.getSymbol().toUpperCase());
				cryptocurrency.setImageUrl(coin.getImageUrl());
				cryptocurrency.setCurrentPrice(coin.getCurrentPrice());
				cryptocurrency.setMarketCap(coin.getMarketCap());
				cryptocurrency.setMarketCapRank(coin.getMarketCapRank());
				cryptocurrency.setVolume24h(coin.getVolume24h());
				cryptocurrency.setPriceChange24h(coin.getPriceChange24h());
				cryptocurrency.setIsActive(true);
				cryptocurrency.setHigh24h(coin.getHigh24h());
				cryptocurrency.setLow24h(coin.getLow24h());
				cryptocurrencyRepository.save(cryptocurrency);
			}

			System.out.println("CoinGecko sync completed successfully.");

		} catch (Exception ex) {

			throw new CoinGeckoServiceException("Unable to fetch market data from CoinGecko.");

		}
	}

	@Override
	@Cacheable(value = "coinChart", key = "#coinId + '-' + #days")
	public List<ChartPointDto> getCoinChart(String coinId, int days) {

		String url = MARKET_CHART_API + coinId + "/market_chart?vs_currency=inr&days=" + days;

		CoinGeckoChartDto response = restTemplate.getForObject(url, CoinGeckoChartDto.class);

		return response.getPrices().stream().map(point -> new ChartPointDto(point.get(0).longValue(), point.get(1)))
				.toList();

	}

}