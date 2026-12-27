package com.cryptoarena.entities;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "watchlists", uniqueConstraints = { @UniqueConstraint(columnNames = { "user_id", "cryptocurrency_id" }) })
@AttributeOverride(name = "id", column = @Column(name = "watchlist_id"))
@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "user")
public class Watchlist extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	// Store only the cryptocurrency ID from Market Service
	@Column(name = "cryptocurrency_id", nullable = false)
	private Long cryptocurrencyId;

	public Watchlist(User user, Long cryptocurrencyId) {
		this.user = user;
		this.cryptocurrencyId = cryptocurrencyId;
	}
}