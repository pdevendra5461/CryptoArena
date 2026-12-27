package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.cryptoarena.enums.AlertEnums.AlertStatus;
import com.cryptoarena.enums.AlertEnums.AlertType;
import com.cryptoarena.enums.AlertEnums.ConditionType;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "price_alerts")
@AttributeOverride(name = "id", column = @Column(name = "alert_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "user")
public class PriceAlert extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Cryptocurrency belongs to Market Service
    // Store only its ID
    @Column(name = "cryptocurrency_id", nullable = false)
    private Long cryptocurrencyId;

    @Enumerated(EnumType.STRING)
    @Column(name = "alert_type", nullable = false, length = 30)
    private AlertType alertType;

    @Enumerated(EnumType.STRING)
    @Column(name = "condition_type", nullable = false, length = 20)
    private ConditionType conditionType;

    @Column(name = "target_value", precision = 18, scale = 2, nullable = false)
    private BigDecimal targetValue;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AlertStatus status = AlertStatus.ACTIVE;

    @Column(name = "triggered_at")
    private LocalDateTime triggeredAt;

    @Column(name = "email_notification", nullable = false)
    private boolean emailNotification = true;

    @Column(name = "sms_notification", nullable = false)
    private boolean smsNotification = false;

    @Column(name = "in_app_notification", nullable = false)
    private boolean inAppNotification = true;

    public PriceAlert(User user,
                      Long cryptocurrencyId,
                      AlertType alertType,
                      ConditionType conditionType,
                      BigDecimal targetValue,
                      boolean emailNotification,
                      boolean smsNotification,
                      boolean inAppNotification) {

        this.user = user;
        this.cryptocurrencyId = cryptocurrencyId;
        this.alertType = alertType;
        this.conditionType = conditionType;
        this.targetValue = targetValue;
        this.emailNotification = emailNotification;
        this.smsNotification = smsNotification;
        this.inAppNotification = inAppNotification;
        this.status = AlertStatus.ACTIVE;
    }
}