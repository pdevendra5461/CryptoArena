package com.cryptoarena.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Transaction;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByPortfolioIdOrderByTransactionTimeDesc(Long portfolioId);

}