package com.routeiq.order.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import java.time.Instant;

public record CreateOrderRequest(
        Long customerId,
        @NotBlank String deliveryAddress,
        @DecimalMin("-90.0") @DecimalMax("90.0") double latitude,
        @DecimalMin("-180.0") @DecimalMax("180.0") double longitude,
        @PositiveOrZero double weightKg,
        @Min(0) Integer serviceTimeMin,
        Instant windowStart,
        Instant windowEnd,
        @Min(0) Integer priority) {
}
