package com.cryptoarena.dtos;

import java.time.LocalDateTime;

import com.cryptoarena.enums.NotificationType;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationResponseDto {

    private Long id;

    private String title;

    private String message;

    private NotificationType type;

    private Boolean isRead;

    private LocalDateTime notificationTime;

}