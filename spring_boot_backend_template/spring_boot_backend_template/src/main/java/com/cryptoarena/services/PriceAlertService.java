package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.PriceAlertRequestDto;
import com.cryptoarena.dtos.PriceAlertResponseDto;

public interface PriceAlertService {

    PriceAlertResponseDto createAlert(PriceAlertRequestDto request);

    List<PriceAlertResponseDto> getUserAlerts();

    PriceAlertResponseDto updateAlert(Long alertId,
            PriceAlertRequestDto request);

    void deleteAlert(Long alertId);

    void checkPriceAlerts();
}