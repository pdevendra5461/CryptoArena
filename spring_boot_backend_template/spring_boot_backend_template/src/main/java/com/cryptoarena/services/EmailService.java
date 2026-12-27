package com.cryptoarena.services;

public interface EmailService {

	void sendPriceAlertEmail(String to, String coinName, String currentPrice, String targetPrice);

	// Password Reset Email
	void sendPasswordResetEmail(String to, String userName, String resetLink);
}