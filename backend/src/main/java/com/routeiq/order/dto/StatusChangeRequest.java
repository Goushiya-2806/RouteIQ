package com.routeiq.order.dto;

import com.routeiq.order.OrderStatus;
import jakarta.validation.constraints.NotNull;

public record StatusChangeRequest(@NotNull OrderStatus status, String note) {
}
