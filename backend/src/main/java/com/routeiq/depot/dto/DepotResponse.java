package com.routeiq.depot.dto;

import com.routeiq.depot.Depot;

public record DepotResponse(Long id, String name, String address, double latitude, double longitude) {

    public static DepotResponse from(Depot d) {
        return new DepotResponse(d.getId(), d.getName(), d.getAddress(), d.getLatitude(), d.getLongitude());
    }
}
