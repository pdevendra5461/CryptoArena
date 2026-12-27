package com.cryptoarena.entities;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.AttributeOverride;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "portfolios")
@AttributeOverride(name = "id", column = @Column(name = "portfolio_id"))

@NoArgsConstructor
@Getter
@Setter
@ToString(exclude = "user")
public class Portfolio extends BaseEntity {

	@OneToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false, unique = true)
	private User user;

    @Column(name = "virtual_balance", nullable = false, precision = 18, scale = 2)
    private BigDecimal virtualBalance = new BigDecimal("1000000.00");

    @Column(name = "total_investment", nullable = false, precision = 18, scale = 2)
    private BigDecimal totalInvestment = BigDecimal.ZERO;

    @Column(name = "current_value", nullable = false, precision = 18, scale = 2)
    private BigDecimal currentValue = BigDecimal.ZERO;

    @Column(name = "profit_loss", nullable = false, precision = 18, scale = 2)
    private BigDecimal profitLoss = BigDecimal.ZERO;

    @Column(name = "total_return_percentage", nullable = false)
    private Double totalReturnPercentage = 0.0;

    @OneToMany(mappedBy = "portfolio")
    private List<Transaction> transactions = new ArrayList<>();
    
    @OneToMany(mappedBy = "portfolio")
    private List<PortfolioHolding> holdings = new ArrayList<>();
    
    
    
    public Portfolio(User user) {
        this.user = user;
        this.virtualBalance = new BigDecimal("1000000.00");
        this.totalInvestment = BigDecimal.ZERO;
        this.currentValue = BigDecimal.ZERO;
        this.profitLoss = BigDecimal.ZERO;
        this.totalReturnPercentage = 0.0;
    }
}