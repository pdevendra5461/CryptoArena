package com.cryptoarena.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.CoinPriceHistory;

public interface CoinPriceHistoryRepository extends JpaRepository<CoinPriceHistory, Long> {

}
