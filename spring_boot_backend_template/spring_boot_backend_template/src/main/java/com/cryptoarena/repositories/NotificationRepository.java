package com.cryptoarena.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

	List<Notification> findByUserId(Long userId);

	List<Notification> findByUserIdOrderByNotificationTimeDesc(Long userId);

}