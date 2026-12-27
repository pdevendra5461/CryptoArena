package com.cryptoarena.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Portfolio;

public interface PortfolioRepository extends JpaRepository<Portfolio, Long> {

    Optional<Portfolio> findByUserId(Long userId);

    boolean existsByUserId(Long userId);

}