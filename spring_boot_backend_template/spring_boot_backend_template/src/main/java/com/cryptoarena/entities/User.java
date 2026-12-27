package com.cryptoarena.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.cryptoarena.enums.Role;
import com.cryptoarena.enums.UserStatus;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "users")
@AttributeOverride(name = "id", column = @Column(name = "user_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "password")
public class User extends BaseEntity {

	@Column(name = "user_name", length = 50, unique = true, nullable = false)
	private String userName;

	@Column(name = "email", length = 100, unique = true, nullable = false)
	private String email;

	@Column(name = "password", nullable = false)
	private String password;

	@Column(name = "phone_no", length = 15, unique = true)
	private String phoneNo;

	@Column(name = "profile_image", length = 500)
	private String profileImage;

	@Enumerated(EnumType.STRING)
	@Column(name = "role", nullable = false, length = 20)
	private Role role = Role.USER;

	@Enumerated(EnumType.STRING)
	@Column(name = "status", nullable = false, length = 20)
	private UserStatus status = UserStatus.ACTIVE;

	// AI Chatbot Usage Tracking

	@Column(name = "daily_ai_requests", nullable = false)
	private Integer dailyAiRequests = 0;

	@Column(name = "last_ai_request_date")
	private LocalDate lastAiRequestDate;
	
	// Password Reset

	@Column(name = "reset_token", length = 100)
	private String resetToken;

	@Column(name = "reset_token_expiry")
	private LocalDateTime resetTokenExpiry;
	
	@OneToMany(mappedBy = "user")
	private List<Watchlist> watchlists = new ArrayList<>();
	
	@OneToMany(mappedBy="user")
	private List<Notification> notifications=new ArrayList<>();
	
	public User(String userName, String email, String password, String phoneNo, String profileImage, Role role,
			UserStatus status) {

		this.userName = userName;
		this.email = email;
		this.password = password;
		this.phoneNo = phoneNo;
		this.profileImage = profileImage;
		this.role = role;
		this.status = status;
	}
}