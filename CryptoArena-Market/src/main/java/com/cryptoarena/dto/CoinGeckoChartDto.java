package com.cryptoarena.dto;

import java.util.List;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CoinGeckoChartDto {

    private List<List<Double>> prices;

}