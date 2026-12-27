package com.cryptoarena.services;

public interface SMSService {

	void sendPriceAlertSMS(String phoneNumber, String coin, String currentPrice, String targetPrice);

}