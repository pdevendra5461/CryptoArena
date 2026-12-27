package com.cryptoarena.service;

import java.util.List;

import com.cryptoarena.dto.ChartPointDto;

public interface CoinGeckoService {

	void syncCoins();

	List<ChartPointDto> getCoinChart(String coinId, int days);
}