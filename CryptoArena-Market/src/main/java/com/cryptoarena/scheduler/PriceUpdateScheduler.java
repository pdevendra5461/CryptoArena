package com.cryptoarena.scheduler;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.cryptoarena.service.CoinGeckoService;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class PriceUpdateScheduler {

    private final CoinGeckoService coinGeckoService;

    @Scheduled(fixedRate = 300000)
    public void updatePrices() {
        coinGeckoService.syncCoins();
    }

}