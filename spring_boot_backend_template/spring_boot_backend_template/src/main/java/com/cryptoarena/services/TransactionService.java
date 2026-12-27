package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.TransactionRequestDto;
import com.cryptoarena.dtos.TransactionResponseDto;

public interface TransactionService {

    TransactionResponseDto buyCoin(TransactionRequestDto request);

    TransactionResponseDto sellCoin(TransactionRequestDto request);

    List<TransactionResponseDto> getTransactionHistory();

}