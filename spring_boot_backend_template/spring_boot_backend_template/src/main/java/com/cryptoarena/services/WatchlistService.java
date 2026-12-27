package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.WatchlistRequestDto;
import com.cryptoarena.dtos.WatchlistResponseDto;

public interface WatchlistService {

    WatchlistResponseDto addToWatchlist(WatchlistRequestDto request);

    List<WatchlistResponseDto> getUserWatchlist();

    void removeFromWatchlist(Long cryptocurrencyId);

}