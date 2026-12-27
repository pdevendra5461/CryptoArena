package com.cryptoarena.serviceImpl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cryptoarena.client.MarketServiceClient;
import com.cryptoarena.dtos.AdminDashboardDto;
import com.cryptoarena.dtos.UpdateUserRequestDto;
import com.cryptoarena.dtos.UserResponseDto;
import com.cryptoarena.repositories.PriceAlertRepository;
import com.cryptoarena.repositories.TransactionRepository;
import com.cryptoarena.repositories.UserRepository;
import com.cryptoarena.repositories.WatchlistRepository;
import com.cryptoarena.services.AdminService;
import com.cryptoarena.services.UserService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

	private final UserRepository userRepository;

	private final MarketServiceClient marketServiceClient;

	private final TransactionRepository transactionRepository;

	private final WatchlistRepository watchlistRepository;

	private final PriceAlertRepository priceAlertRepository;

	// Reuse UserService methods
	private final UserService userService;

	@Override
	@Transactional(readOnly = true)
	public AdminDashboardDto getDashboard() {

		AdminDashboardDto dashboard = new AdminDashboardDto();

		dashboard.setTotalUsers(userRepository.count());

		dashboard.setTotalCryptocurrencies(marketServiceClient.getCoinCount());

		dashboard.setTotalTransactions(transactionRepository.count());

		dashboard.setTotalWatchlists(watchlistRepository.count());

		dashboard.setTotalPriceAlerts(priceAlertRepository.count());

		return dashboard;
	}

	@Override
	@Transactional(readOnly = true)
	public List<UserResponseDto> getAllUsers() {

		return userService.getAllUsers();
	}

	@Override
	@Transactional(readOnly = true)
	public UserResponseDto getUserById(Long id) {

		return userService.getUserById(id);
	}

	@Override
	public UserResponseDto updateUser(Long id, UpdateUserRequestDto dto) {

		return userService.updateUser(id, dto);
	}

	@Override
	public void deleteUser(Long id) {

		userService.deleteUser(id);
	}
}