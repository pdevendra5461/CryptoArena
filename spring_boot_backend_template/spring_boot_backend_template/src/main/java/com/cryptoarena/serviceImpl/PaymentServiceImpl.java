package com.cryptoarena.serviceImpl;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

import org.json.JSONObject;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.customException.InvalidPaymentException;
import com.cryptoarena.customException.PaymentVerificationException;
import com.cryptoarena.customException.ResourceNotFoundException;
import com.cryptoarena.customException.UnauthorizedPaymentException;
import com.cryptoarena.dtos.CreateOrderRequestDto;
import com.cryptoarena.dtos.CreateOrderResponseDto;
import com.cryptoarena.dtos.PaymentResponseDto;
import com.cryptoarena.dtos.VerifyPaymentRequestDto;
import com.cryptoarena.entities.Payment;
import com.cryptoarena.entities.SubscriptionPlan;
import com.cryptoarena.entities.User;
import com.cryptoarena.enums.PaymentStatus;
import com.cryptoarena.repositories.PaymentRepository;
import com.cryptoarena.repositories.SubscriptionPlanRepository;
import com.cryptoarena.security.CustomUserDetails;
import com.cryptoarena.services.PaymentService;
import com.cryptoarena.services.SubscriptionService;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

	private final PaymentRepository paymentRepository;

	private final SubscriptionPlanRepository subscriptionPlanRepository;

	private final SubscriptionService subscriptionService;

	private final ModelMapper modelMapper;

	@Value("${razorpay.key.id}")
	private String razorpayKeyId;

	@Value("${razorpay.key.secret}")
	private String razorpayKeySecret;

	/**
	 * Returns currently logged-in user from JWT.
	 */
	private User getLoggedInUser() {

		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

		return userDetails.getUser();
	}

	/**
	 * Creates a Razorpay order and stores a PENDING payment.
	 */
	@Override
	public CreateOrderResponseDto createOrder(CreateOrderRequestDto request) {

		try {

			User user = getLoggedInUser();

			SubscriptionPlan plan = subscriptionPlanRepository.findById(request.getPlanId())
					.orElseThrow(() -> new ResourceNotFoundException("Subscription plan not found."));

			RazorpayClient razorpay = new RazorpayClient(razorpayKeyId, razorpayKeySecret);

			JSONObject orderRequest = new JSONObject();

			orderRequest.put("amount", plan.getPlanPrice().multiply(BigDecimal.valueOf(100)).intValue());

			orderRequest.put("currency", "INR");

			orderRequest.put("receipt", "receipt_" + System.currentTimeMillis());

			Order order = razorpay.orders.create(orderRequest);

			Payment payment = new Payment();

			payment.setUser(user);
			payment.setSubscriptionPlan(plan);
			payment.setAmount(plan.getPlanPrice());
			payment.setCurrency("INR");
			payment.setPaymentStatus(PaymentStatus.PENDING);
			payment.setRazorpayOrderId(order.get("id"));
			payment.setPaymentDate(LocalDateTime.now());

			Payment savedPayment = paymentRepository.save(payment);

			CreateOrderResponseDto response = new CreateOrderResponseDto();

			response.setPaymentId(savedPayment.getId());
			response.setOrderId(order.get("id"));
			response.setAmount(plan.getPlanPrice());
			response.setCurrency("INR");
			response.setKey(razorpayKeyId);

			return response;

		} catch (Exception e) {

			throw new RuntimeException("Unable to create Razorpay order.", e);
		}
	}

	@Override
	public PaymentResponseDto verifyPayment(VerifyPaymentRequestDto request) {

		User loggedInUser = getLoggedInUser();

		Payment payment = paymentRepository.findById(request.getPaymentId())
				.orElseThrow(() -> new ResourceNotFoundException("Payment not found."));

		// User can verify only his own payment
		if (!payment.getUser().getId().equals(loggedInUser.getId())) {
			throw new UnauthorizedPaymentException("You are not authorized to access this payment.");
		}

		// Prevent duplicate verification
		if (payment.getPaymentStatus() == PaymentStatus.SUCCESS) {
			throw new InvalidPaymentException("Payment has already been verified.");
		}

		// Order ID validation
		if (!Objects.equals(payment.getRazorpayOrderId(), request.getRazorpayOrderId())) {

			throw new InvalidPaymentException("Invalid Razorpay Order ID.");
		}

		// Verify Razorpay Signature
		JSONObject options = new JSONObject();

		options.put("razorpay_order_id", request.getRazorpayOrderId());

		options.put("razorpay_payment_id", request.getRazorpayPaymentId());

		options.put("razorpay_signature", request.getRazorpaySignature());

		try {

			boolean isValidSignature = Utils.verifyPaymentSignature(options, razorpayKeySecret);

			if (!isValidSignature) {

				payment.setPaymentStatus(PaymentStatus.FAILED);

				paymentRepository.save(payment);

				throw new PaymentVerificationException("Payment signature verification failed.");
			}

		} catch (RazorpayException e) {

			payment.setPaymentStatus(PaymentStatus.FAILED);

			paymentRepository.save(payment);

			throw new PaymentVerificationException("Unable to verify Razorpay signature.");
		}

		// Payment Successful
		payment.setPaymentStatus(PaymentStatus.SUCCESS);

		payment.setRazorpayPaymentId(request.getRazorpayPaymentId());

		payment.setPaymentDate(LocalDateTime.now());

		Payment savedPayment = paymentRepository.save(payment);

		// Activate Premium Subscription
		subscriptionService.activateSubscription(savedPayment.getUser(), savedPayment.getSubscriptionPlan());

		return mapToPaymentResponseDto(savedPayment);
	}

	/**
	 * Converts Payment Entity to DTO.
	 */
	private PaymentResponseDto mapToPaymentResponseDto(Payment payment) {

		PaymentResponseDto dto = modelMapper.map(payment, PaymentResponseDto.class);

		dto.setPaymentId(payment.getId());

		dto.setPlanName(payment.getSubscriptionPlan().getPlanName());

		return dto;
	}

	@Override
	@Transactional(readOnly = true)
	public List<PaymentResponseDto> getMyPayments() {

		User user = getLoggedInUser();

		List<Payment> payments = paymentRepository.findByUserIdOrderByPaymentDateDesc(user.getId());

		return payments.stream().map(this::mapToPaymentResponseDto).toList();
	}
}