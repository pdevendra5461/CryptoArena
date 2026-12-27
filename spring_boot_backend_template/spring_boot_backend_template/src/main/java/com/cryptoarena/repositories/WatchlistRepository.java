package com.cryptoarena.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Watchlist;

public interface WatchlistRepository extends JpaRepository<Watchlist, Long> {

	List<Watchlist> findByUserId(Long userId);

	Optional<Watchlist> findByUserIdAndCryptocurrencyId(Long userId, Long cryptocurrencyId);

	boolean existsByUserIdAndCryptocurrencyId(Long userId, Long cryptocurrencyId);

}