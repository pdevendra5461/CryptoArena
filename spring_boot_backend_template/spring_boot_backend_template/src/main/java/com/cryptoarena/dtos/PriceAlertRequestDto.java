package com.cryptoarena.dtos;

import java.math.BigDecimal;

import com.cryptoarena.enums.AlertEnums.AlertType;
import com.cryptoarena.enums.AlertEnums.ConditionType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PriceAlertRequestDto {

    //private Long userId;

    private Long cryptocurrencyId;

    private AlertType alertType;

    private ConditionType conditionType;

    private BigDecimal targetValue;

    private boolean emailNotification;

    private boolean smsNotification;

    private boolean inAppNotification;

}