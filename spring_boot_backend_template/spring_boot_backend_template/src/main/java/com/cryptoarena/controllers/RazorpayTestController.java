package com.cryptoarena.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.RazorpayClient;

@RestController
@RequestMapping("/test")
public class RazorpayTestController {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @GetMapping
    public String test() throws Exception {

        RazorpayClient client = new RazorpayClient(keyId, keySecret);

        return "Razorpay Connected Successfully";
    }
}