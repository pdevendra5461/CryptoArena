package com.cryptoarena.service;

import java.util.List;

import com.cryptoarena.dto.CryptocurrencyRequestDto;
import com.cryptoarena.dto.CryptocurrencyResponseDto;

public interface CryptoService {

    List<CryptocurrencyResponseDto> getAllCoins();

    CryptocurrencyResponseDto getCoinById(Long id);

    CryptocurrencyResponseDto getCoinBySymbol(String symbol);

    List<CryptocurrencyResponseDto> searchCoins(String keyword);

    CryptocurrencyResponseDto addCoin(CryptocurrencyRequestDto dto);

    CryptocurrencyResponseDto updateCoin(Long id, CryptocurrencyRequestDto dto);

    void deleteCoin(Long id);

    Long getCoinCount();

}