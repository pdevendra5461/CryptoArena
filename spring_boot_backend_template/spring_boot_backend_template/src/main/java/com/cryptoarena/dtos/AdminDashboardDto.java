package com.cryptoarena.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminDashboardDto {

    private long totalUsers;

    private long totalCryptocurrencies;

    private long totalTransactions;

    private long totalWatchlists;

    private long totalPriceAlerts;

}