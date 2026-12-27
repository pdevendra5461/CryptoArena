package com.cryptoarena.dtos;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateOrderRequestDto {

	@NotNull(message = "Plan Id is required")
	private Long planId;

}