package com.cryptoarena.serviceImpl;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.cryptoarena.services.EmailService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

	private final JavaMailSender mailSender;

	@Override
	public void sendPriceAlertEmail(String to, String coinName, String currentPrice, String targetPrice) {

		SimpleMailMessage message = new SimpleMailMessage();

		message.setTo(to);

		message.setSubject("CryptoArena Price Alert");

		message.setText("Hello,\n\n" + coinName + " has reached your target price.\n\n" + "Current Price : ₹"
				+ currentPrice + "\nTarget Price : ₹" + targetPrice + "\n\nThank you for using CryptoArena.");

		mailSender.send(message);
	}

	@Async
	@Override
	public void sendPasswordResetEmail(String to, String userName, String resetLink) {

		SimpleMailMessage message = new SimpleMailMessage();

		message.setTo(to);

		message.setSubject("CryptoArena Password Reset");

		message.setText("Hello " + userName + ",\n\n" + "We received a request to reset your CryptoArena password.\n\n"
				+ "Click the link below to reset your password:\n\n" + resetLink + "\n\n"
				+ "This link is valid for 15 minutes.\n\n"
				+ "If you did not request this, simply ignore this email.\n\n" + "Regards,\n" + "CryptoArena Team");

		mailSender.send(message);
	}
}