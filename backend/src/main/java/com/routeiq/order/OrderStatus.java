package com.routeiq.order;

import java.util.EnumSet;
import java.util.Set;

/**
 * CREATED -> ASSIGNED -> PICKED_UP -> OUT_FOR_DELIVERY -> ARRIVED -> DELIVERED
 *                                                           |
 *                                                           +-> FAILED -> RESCHEDULED / RETURNED
 */
public enum OrderStatus {
    CREATED, ASSIGNED, PICKED_UP, OUT_FOR_DELIVERY, ARRIVED, DELIVERED, FAILED, RESCHEDULED, RETURNED;

    public Set<OrderStatus> allowedNext() {
        return switch (this) {
            case CREATED -> EnumSet.of(ASSIGNED);
            case ASSIGNED -> EnumSet.of(PICKED_UP, CREATED);
            case PICKED_UP -> EnumSet.of(OUT_FOR_DELIVERY);
            case OUT_FOR_DELIVERY -> EnumSet.of(ARRIVED, FAILED);
            case ARRIVED -> EnumSet.of(DELIVERED, FAILED);
            case FAILED -> EnumSet.of(RESCHEDULED, RETURNED);
            case RESCHEDULED -> EnumSet.of(ASSIGNED);
            case DELIVERED, RETURNED -> EnumSet.noneOf(OrderStatus.class);
        };
    }

    public boolean canTransitionTo(OrderStatus next) {
        return allowedNext().contains(next);
    }
}
