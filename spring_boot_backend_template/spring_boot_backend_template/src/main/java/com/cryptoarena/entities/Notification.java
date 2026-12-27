package com.cryptoarena.entities;

import java.time.LocalDateTime;

import com.cryptoarena.enums.NotificationType;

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
@Table(name = "notifications")
@AttributeOverride(name = "id",
column = @Column(name = "notification_id"))

@Getter
@Setter
@NoArgsConstructor
@ToString(exclude = "user")
public class Notification extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name="user_id",nullable=false)
    private User user;

    @Column(nullable=false,length=100)
    private String title;

    @Column(nullable=false,length=500)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable=false)
    private NotificationType type;

    @Column(nullable=false)
    private Boolean isRead=false;

    @Column(nullable=false)
    private LocalDateTime notificationTime=LocalDateTime.now();

}