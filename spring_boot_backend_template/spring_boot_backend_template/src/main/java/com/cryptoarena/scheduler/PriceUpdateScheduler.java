package com.cryptoarena.scheduler;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.services.PriceAlertService;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class PriceUpdateScheduler {

    private final MarketServiceClient marketServiceClient;
    private final PriceAlertService priceAlertService;

    // Sync latest prices from Market Service every 5 minutes
    @Scheduled(fixedRate = 300000)
    public void updatePrices() {
        marketServiceClient.syncCoins();
    }

    // Check alerts every 10 seconds
    @Scheduled(fixedRate = 10000)
    public void checkAlerts() {
        priceAlertService.checkPriceAlerts();
    }
}