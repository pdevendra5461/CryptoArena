//package com.cryptoarena.dtos;
//
//
//import lombok.Getter;
//import lombok.Setter;
//
//@Getter
//@Setter
//public class CryptocurrencyRequestDto {
//
//    private String coinId;
//
//    private String symbol;
//
//    private String name;
//
//    private String imageUrl;
//}

package com.cryptoarena.dtos;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CryptocurrencyRequestDto {

    private String coinId;
    private String symbol;
    private String name;
    private String imageUrl;

    private BigDecimal currentPrice;
    private BigDecimal marketCap;
    private BigDecimal volume24h;
    private Double priceChange24h;
}