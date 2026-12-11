package com.routeiq.order;

import com.routeiq.common.BadRequestException;
import com.routeiq.common.NotFoundException;
import com.routeiq.order.dto.CreateOrderRequest;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final OrderRepository repository;

    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public Order create(CreateOrderRequest req) {
        if (req.windowStart() != null && req.windowEnd() != null
                && req.windowEnd().isBefore(req.windowStart())) {
            throw new BadRequestException("windowEnd must be after windowStart");
        }
        Order order = new Order();
        order.setCustomerId(req.customerId());
        order.setDeliveryAddress(req.deliveryAddress());
        order.setLatitude(req.latitude());
        order.setLongitude(req.longitude());
        order.setWeightKg(req.weightKg());
        if (req.serviceTimeMin() != null) order.setServiceTimeMin(req.serviceTimeMin());
        order.setWindowStart(req.windowStart());
        order.setWindowEnd(req.windowEnd());
        if (req.priority() != null) order.setPriority(req.priority());
        order.setTrackingToken(newTrackingToken());
        return repository.save(order);
    }

    @Transactional(readOnly = true)
    public List<Order> list(OrderStatus status) {
        return status == null ? repository.findAll() : repository.findByStatus(status);
    }

    @Transactional(readOnly = true)
    public Order get(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Order " + id + " not found"));
    }

    @Transactional
    public Order changeStatus(Long id, OrderStatus next) {
        Order order = get(id);
        if (!order.getStatus().canTransitionTo(next)) {
            throw new BadRequestException(
                    "Cannot change status from " + order.getStatus() + " to " + next);
        }
        order.setStatus(next);
        // TODO: write order_status_history, publish /topic/order-status, create notification
        return order;
    }

    /** 32 random bytes, URL-safe: long and unguessable. */
    private static String newTrackingToken() {
        byte[] bytes = new byte[32];
        RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
