package com.cryptoarena.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cryptoarena.entities.Payment;
import com.cryptoarena.enums.PaymentStatus;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

	List<Payment> findByUserIdOrderByPaymentDateDesc(Long userId);

    Optional<Payment> findByRazorpayOrderId(String razorpayOrderId);

    List<Payment> findByPaymentStatus(PaymentStatus paymentStatus);

}