package com.cryptoarena.dtos;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CoinGeckoCoinDto {

    private String id;

    private String symbol;

    private String name;

    @JsonProperty("image")
    private String imageUrl;

    @JsonProperty("current_price")
    private BigDecimal currentPrice;

    @JsonProperty("market_cap")
    private BigDecimal marketCap;

    @JsonProperty("total_volume")
    private BigDecimal volume24h;

    @JsonProperty("price_change_percentage_24h")
    private Double priceChange24h;

}