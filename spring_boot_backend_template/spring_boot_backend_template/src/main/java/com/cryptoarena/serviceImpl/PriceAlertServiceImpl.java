package com.cryptoarena.serviceImpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.dtos.CryptocurrencyResponseDto;
import com.cryptoarena.dtos.PriceAlertRequestDto;
import com.cryptoarena.dtos.PriceAlertResponseDto;
import com.cryptoarena.entities.Notification;
import com.cryptoarena.entities.PriceAlert;
import com.cryptoarena.entities.User;
import com.cryptoarena.enums.NotificationType;
import com.cryptoarena.enums.AlertEnums.AlertStatus;
import com.cryptoarena.enums.AlertEnums.ConditionType;
import com.cryptoarena.repositories.NotificationRepository;
import com.cryptoarena.repositories.PriceAlertRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.EmailService;
import com.cryptoarena.services.PriceAlertService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class PriceAlertServiceImpl implements PriceAlertService {

	private final PriceAlertRepository priceAlertRepository;
	private final MarketServiceClient marketServiceClient;
	private final NotificationRepository notificationRepository;
	private final ModelMapper modelMapper;
	private final EmailService emailService;

	/**
	 * Returns the currently authenticated user from JWT.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	@Override
	public PriceAlertResponseDto createAlert(PriceAlertRequestDto request) {

		User user = getLoggedInUser();

		// Verify cryptocurrency exists in Market Service
		CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(request.getCryptocurrencyId());

		PriceAlert alert = new PriceAlert();

		alert.setUser(user);

		// Store only cryptocurrency ID
		alert.setCryptocurrencyId(crypto.getId());

		alert.setAlertType(request.getAlertType());
		alert.setConditionType(request.getConditionType());
		alert.setTargetValue(request.getTargetValue());

		alert.setEmailNotification(request.isEmailNotification());
		alert.setSmsNotification(request.isSmsNotification());
		alert.setInAppNotification(request.isInAppNotification());

		PriceAlert saved = priceAlertRepository.save(alert);

		PriceAlertResponseDto response = modelMapper.map(saved, PriceAlertResponseDto.class);

		response.setCoinName(crypto.getName());
		response.setSymbol(crypto.getSymbol());

		return response;
	}

	@Override
	@Transactional(readOnly = true)
	public List<PriceAlertResponseDto> getUserAlerts() {

		User user = getLoggedInUser();

		return priceAlertRepository.findByUserId(user.getId()).stream().map(alert -> {

			PriceAlertResponseDto dto = modelMapper.map(alert, PriceAlertResponseDto.class);

			CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(alert.getCryptocurrencyId());

			dto.setCoinName(crypto.getName());
			dto.setSymbol(crypto.getSymbol());

			return dto;

		}).collect(Collectors.toList());

	}

	@Override
	public PriceAlertResponseDto updateAlert(Long alertId, PriceAlertRequestDto request) {

		User user = getLoggedInUser();

		PriceAlert alert = priceAlertRepository.findById(alertId)
				.orElseThrow(() -> new ResourceNotFoundException("Alert not found."));

		// User can update only his own alert
		if (!alert.getUser().getId().equals(user.getId())) {
			throw new ResourceNotFoundException("You are not authorized to update this alert.");
		}

		// Verify cryptocurrency exists in Market Service
		CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(request.getCryptocurrencyId());

		// Store only cryptocurrency ID
		alert.setCryptocurrencyId(crypto.getId());

		alert.setAlertType(request.getAlertType());
		alert.setConditionType(request.getConditionType());
		alert.setTargetValue(request.getTargetValue());

		alert.setEmailNotification(request.isEmailNotification());
		alert.setSmsNotification(request.isSmsNotification());
		alert.setInAppNotification(request.isInAppNotification());

		PriceAlert updated = priceAlertRepository.save(alert);

		PriceAlertResponseDto response = modelMapper.map(updated, PriceAlertResponseDto.class);

		response.setCoinName(crypto.getName());
		response.setSymbol(crypto.getSymbol());

		return response;
	}

	@Override
	public void deleteAlert(Long alertId) {

		User user = getLoggedInUser();

		PriceAlert alert = priceAlertRepository.findById(alertId)
				.orElseThrow(() -> new ResourceNotFoundException("Alert not found."));

		// Prevent users from deleting someone else's alert
		if (!alert.getUser().getId().equals(user.getId())) {
			throw new ResourceNotFoundException("You are not authorized to delete this alert.");
		}

		priceAlertRepository.delete(alert);
	}

	@Override
	public void checkPriceAlerts() {

		List<PriceAlert> alerts = priceAlertRepository.findByStatus(AlertStatus.ACTIVE);

		for (PriceAlert alert : alerts) {

			CryptocurrencyResponseDto crypto = marketServiceClient.getCoinById(alert.getCryptocurrencyId());

			if (crypto.getCurrentPrice() == null) {
				continue;
			}

			boolean triggered = false;

			if (alert.getConditionType() == ConditionType.ABOVE
					&& crypto.getCurrentPrice().compareTo(alert.getTargetValue()) >= 0) {

				triggered = true;
			}

			if (alert.getConditionType() == ConditionType.BELOW
					&& crypto.getCurrentPrice().compareTo(alert.getTargetValue()) <= 0) {

				triggered = true;
			}

			if (triggered) {

				alert.setStatus(AlertStatus.TRIGGERED);
				alert.setTriggeredAt(LocalDateTime.now());

				priceAlertRepository.save(alert);

				Notification notification = new Notification();

				notification.setUser(alert.getUser());
				notification.setTitle("Price Alert");
				notification.setMessage(crypto.getName() + " reached your target price of " + alert.getTargetValue());

				notification.setType(NotificationType.PRICE_ALERT);

				notificationRepository.save(notification);

				if (alert.isEmailNotification()) {

					emailService.sendPriceAlertEmail(alert.getUser().getEmail(), crypto.getName(),
							crypto.getCurrentPrice().toString(), alert.getTargetValue().toString());

				}

				System.out.println("================================");
				System.out.println("PRICE ALERT TRIGGERED");
				System.out.println("Coin : " + crypto.getName());
				System.out.println("Current Price : " + crypto.getCurrentPrice());
				System.out.println("Target Price : " + alert.getTargetValue());
				System.out.println("Notification Created Successfully");
				System.out.println("================================");
			}
		}
	}

}