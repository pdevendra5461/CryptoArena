package com.cryptoarena.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Cryptocurrency;

public interface CryptocurrencyRepository extends JpaRepository<Cryptocurrency, Long> {

    Optional<Cryptocurrency> findByCoinGeckoId(String coinGeckoId);

    Optional<Cryptocurrency> findBySymbol(String symbol);

    List<Cryptocurrency> findByNameContainingIgnoreCase(String keyword);

    boolean existsByCoinGeckoId(String coinGeckoId);

    boolean existsBySymbol(String symbol);

}