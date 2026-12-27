package com.cryptoarena.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.PriceAlert;
import com.cryptoarena.enums.AlertEnums.AlertStatus;

public interface PriceAlertRepository extends JpaRepository<PriceAlert, Long> {

    List<PriceAlert> findByUserId(Long userId);
    List<PriceAlert> findByStatus(AlertStatus status);
}