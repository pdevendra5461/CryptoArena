package com.cryptoarena.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.NotificationResponseDto;
import com.cryptoarena.entities.Notification;
import com.cryptoarena.entities.User;
import com.cryptoarena.repositories.NotificationRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.NotificationService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

	private final NotificationRepository notificationRepository;
	private final ModelMapper modelMapper;

	/**
	 * Returns currently authenticated user.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	@Transactional(readOnly = true)
	public List<NotificationResponseDto> getUserNotifications() {

		User user = getLoggedInUser();

		return notificationRepository.findByUserIdOrderByNotificationTimeDesc(user.getId()).stream()
				.map(notification -> modelMapper.map(notification, NotificationResponseDto.class))
				.collect(Collectors.toList());
	}

	@Override
	public NotificationResponseDto markAsRead(Long notificationId) {

		User user = getLoggedInUser();

		Notification notification = notificationRepository.findById(notificationId)
				.orElseThrow(() -> new ResourceNotFoundException("Notification not found."));

		if (!notification.getUser().getId().equals(user.getId())) {
			throw new ResourceNotFoundException("You are not authorized to access this notification.");
		}

		notification.setIsRead(true);

		Notification updated = notificationRepository.save(notification);

		return modelMapper.map(updated, NotificationResponseDto.class);
	}

	@Override
	public void markAllAsRead() {

		User user = getLoggedInUser();

		List<Notification> notifications = notificationRepository.findByUserId(user.getId());

		notifications.forEach(notification -> notification.setIsRead(true));

		notificationRepository.saveAll(notifications);
	}

	@Override
	public void deleteNotification(Long notificationId) {

		User user = getLoggedInUser();

		Notification notification = notificationRepository.findById(notificationId)
				.orElseThrow(() -> new ResourceNotFoundException("Notification not found."));

		if (!notification.getUser().getId().equals(user.getId())) {
			throw new ResourceNotFoundException("You are not authorized to delete this notification.");
		}

		notificationRepository.delete(notification);
	}
}