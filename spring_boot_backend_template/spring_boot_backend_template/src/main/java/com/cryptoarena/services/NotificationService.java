package com.cryptoarena.services;

import java.util.List;

import com.cryptoarena.dtos.NotificationResponseDto;

public interface NotificationService {

	List<NotificationResponseDto> getUserNotifications();

	NotificationResponseDto markAsRead(Long notificationId);

	void markAllAsRead();

	void deleteNotification(Long notificationId);

}