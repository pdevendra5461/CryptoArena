package com.cryptoarena.dtos;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.AlertEnums.AlertStatus;
import com.cryptoarena.enums.AlertEnums.AlertType;
import com.cryptoarena.enums.AlertEnums.ConditionType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PriceAlertResponseDto {

    private Long id;

    private String coinName;

    private String symbol;

    private AlertType alertType;

    private ConditionType conditionType;

    private BigDecimal targetValue;

    private AlertStatus status;

    private LocalDateTime triggeredAt;

    private boolean emailNotification;

    private boolean smsNotification;

    private boolean inAppNotification;

}